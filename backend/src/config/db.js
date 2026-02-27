import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL||"mongodb://localhost:27017/DB");

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("❌ Database connection failed:", error.message);
    process.exit(1); // server band ho jayega agar DB fail hua
  }
};

export default connectDB;