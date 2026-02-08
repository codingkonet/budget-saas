import mongoose from "mongoose";

const MONGO = process.env.MONGO_URL;
if (!MONGO) throw new Error("Missing MONGO_URL env");

let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

export async function dbConnect() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) cached.promise = mongoose.connect(MONGO);
  cached.conn = await cached.promise;
  return cached.conn;
}