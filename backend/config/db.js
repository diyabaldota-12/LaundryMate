import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

const connectDB = async () => {
  try {
    // First try connecting to configured MongoDB
    try {
      const conn = await mongoose.connect(process.env.MONGO_URI);
      console.log(`✅ MongoDB connected: ${conn.connection.host}`);
      return;
    } catch (localError) {
      console.warn("⚠️ Could not connect to configured MongoDB, falling back to in-memory database...");
      console.log("MongoDB connection error:", localError.message);
    }

    // If local connection fails, use in-memory database
    const mongod = await MongoMemoryServer.create();
    const mongoUri = mongod.getUri();
    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB connected (in-memory): ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
