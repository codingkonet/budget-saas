import jwt from "jsonwebtoken";

export function getUser(req) {
  const t = req.headers.authorization;
  if (!t) throw new Error("No token");
  return jwt.verify(t, process.env.JWT_SECRET);
}

export function requireAdmin(req) {
  const u = getUser(req);
  if (u.role !== "admin") throw new Error("Not admin");
  return u;
}