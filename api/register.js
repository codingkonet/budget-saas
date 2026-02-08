import { dbConnect } from "./_db.js";
import { User } from "./models.js";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  await dbConnect();

  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  try {
    const u = await User.create({ name, email, password: hash });
    res.json({ id: u._id });
  } catch {
    res.status(400).json({ error: "email exists" });
  }
}