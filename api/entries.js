import { dbConnect } from "./_db.js";
import { Entry } from "./models.js";
import { getUser } from "./_auth.js";

export default async function handler(req, res) {
  await dbConnect();
  const user = getUser(req);

  if (req.method === "GET") {
    return res.json(await Entry.find({ userId: user.id }));
  }

  if (req.method === "POST") {
    return res.json(await Entry.create({ ...req.body, userId: user.id }));
  }

  if (req.method === "DELETE") {
    await Entry.deleteOne({ _id: req.query.id, userId: user.id });
    return res.json({ ok: true });
  }

  res.status(405).end();
}