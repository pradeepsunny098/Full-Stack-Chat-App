import express from "express";
import dotenv from "dotenv";
import authroutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import cookieParser from "cookie-parser";
import {connectDB} from "./lib/db.js";
import cors from "cors";
import {app,server} from "./lib/socket.js";

import path from "path";

dotenv.config();

const PORT = process.env.PORT || 5002;

const __dirname = path.resolve();

// IMPORTANT: CORS must be first!
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Then other middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth",authroutes);
app.use("/api/messages",messageRoutes);
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../Frontend/dist")));

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../Frontend/dist/index.html"));
    })
}

server.listen(PORT, async () => {
    console.log("Server is running on port:" + PORT);
    try {
        await connectDB();
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error);
    }
});