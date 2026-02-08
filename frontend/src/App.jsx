import { useEffect, useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const API = "/api";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  if (!token) return <Auth setToken={setToken} setRole={setRole} />;
  if (role === "admin") return <Admin token={token} logout={()=>logout(setToken,setRole)} />;
  return <Dashboard token={token} logout={()=>logout(setToken,setRole)} />;
}

function logout(setToken,setRole){
  localStorage.clear();
  setToken(null);
  setRole(null);
}

function Auth({ setToken, setRole }) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  async function login(){
    const r = await fetch(API+"/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
    const d = await r.json();
    localStorage.setItem("token",d.token);
    localStorage.setItem("role",d.role);
    setToken(d.token);
    setRole(d.role);
  }

  return <div style={{padding:40}}>
    <input placeholder="email" onChange={e=>setEmail(e.target.value)} />
    <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)} />
    <button onClick={login}>Login</button>
  </div>;
}

function Dashboard({ token, logout }) {
  const [entries,setEntries]=useState([]);

  useEffect(()=>{
    fetch(API+"/entries",{headers:{Authorization:token}})
      .then(r=>r.json()).then(setEntries);
  },[]);

  const balance = useMemo(()=>entries.reduce((s,e)=>e.type==="income"?s+e.amount:s-e.amount,0),[entries]);

  return <div style={{padding:40}}>
    <h2>User Dashboard</h2>
    <div>Balance: {balance}</div>
    <button onClick={logout}>Logout</button>
  </div>;
}

function Admin({ token, logout }) {
  const [users,setUsers]=useState([]);
  const [stats,setStats]=useState(null);

  function load(){
    fetch(API+"/admin-users",{headers:{Authorization:token}}).then(r=>r.json()).then(setUsers);
    fetch(API+"/admin-stats",{headers:{Authorization:token}}).then(r=>r.json()).then(setStats);
  }

  async function del(id){
    await fetch(API+"/admin-delete-user?id="+id,{method:"DELETE",headers:{Authorization:token}});
    load();
  }

  useEffect(load,[]);

  return (
    <div style={{padding:40}}>
      <h2>Admin Panel</h2>
      <button onClick={logout}>Logout</button>

      {stats && (
        <BarChart width={400} height={200} data={stats.agg}>
          <XAxis dataKey="_id" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" />
        </BarChart>
      )}

      <h3>Users</h3>
      {users.map(u => (
        <div key={u._id}>
          {u.email} — entries: {u.entries}
          <button onClick={()=>del(u._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}