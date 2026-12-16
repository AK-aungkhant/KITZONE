import mongoose from "mongoose";

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error("MONGODB_URI is missing from .env file");
  }

  const conn = await mongoose.connect(mongoURI);

  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

export default connectDB;