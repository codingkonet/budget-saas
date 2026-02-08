import { dbConnect } from "./_db.js";
import { User, Entry } from "./models.js";
import { requireAdmin } from "./_auth.js";

export default async function handler(req, res) {
  await dbConnect();
  requireAdmin(req);

  const users = await User.countDocuments();
  const entries = await Entry.countDocuments();

  const agg = await Entry.aggregate([
    { $group: { _id: "$type", total: { $sum: "$amount" } } },
  ]);

  res.json({ users, entries, agg });
}