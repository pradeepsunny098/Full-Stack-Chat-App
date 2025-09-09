import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            connectTimeoutMS: 60000,    // 60 seconds
            socketTimeoutMS: 60000,     // 60 seconds
            serverSelectionTimeoutMS: 60000, // 60 seconds
        });
        console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB connection error:", error.message);
        process.exit(1); // Exit if can't connect
    }
};