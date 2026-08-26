import mongoose from "mongoose";

let connection: Promise<typeof mongoose> | null = null;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required. Add it to your local .env file.");
  connection ??= mongoose.connect(uri);
  return connection;
}
