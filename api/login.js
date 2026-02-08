import { dbConnect } from "./_db.js";
import { User } from "./models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  await dbConnect();

  const { email, password } = req.body;
  const u = await User.findOne({ email });
  if (!u) return res.status(401).end();

  const ok = await bcrypt.compare(password, u.password);
  if (!ok) return res.status(401).end();

  const token = jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET);
  res.json({ token, role: u.role });
}