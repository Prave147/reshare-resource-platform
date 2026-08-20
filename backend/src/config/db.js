import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoMemoryServer = null;

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/reshare';
    console.log(`Connecting to MongoDB...`);
    
    // Attempt primary connection
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log(`MongoDB Connected successfully to: ${mongoose.connection.host}`);
    } catch (primaryErr) {
      console.warn(`Could not connect to MongoDB at ${uri}. Launching local MongoDB Memory Server fallback...`);
      mongoMemoryServer = await MongoMemoryServer.create();
      const memoryUri = mongoMemoryServer.getUri();
      await mongoose.connect(memoryUri);
      console.log(`Connected to in-memory MongoDB database at: ${memoryUri}`);
    }
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};
