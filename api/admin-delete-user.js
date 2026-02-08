import { dbConnect } from "./_db.js";
import { User, Entry } from "./models.js";
import { requireAdmin } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "DELETE") return res.status(405).end();
  await dbConnect();
  requireAdmin(req);

  const { id } = req.query;
  await Entry.deleteMany({ userId: id });
  await User.deleteOne({ _id: id });

  res.json({ ok: true });
}