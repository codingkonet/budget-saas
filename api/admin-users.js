import { dbConnect } from "./_db.js";
import { User, Entry } from "./models.js";
import { requireAdmin } from "./_auth.js";

export default async function handler(req, res) {
  await dbConnect();
  requireAdmin(req);

  const users = await User.find().lean();

  const withCounts = await Promise.all(
    users.map(async (u) => ({
      ...u,
      entries: await Entry.countDocuments({ userId: u._id.toString() }),
    }))
  );

  res.json(withCounts);
}