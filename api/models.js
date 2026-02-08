import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "user" },
  plan: { type: String, default: "free" },
  createdAt: { type: Date, default: Date.now },
});

const EntrySchema = new mongoose.Schema({
  userId: String,
  type: String,
  category: String,
  amount: Number,
  date: Number,
});

export const User = mongoose.models.User || mongoose.model("User", UserSchema);
export const Entry = mongoose.models.Entry || mongoose.model("Entry", EntrySchema);