import express from 'express';
import dotenv from "dotenv";
import { connectDb } from './database/db.js';
import Razorpay from "razorpay";
import cors from "cors";

dotenv.config();

// Initialize Razorpay
export const instance = new Razorpay({
    key_id: process.env.Razorpay_Key,     // FRONTEND key (public)
    key_secret: process.env.Razorpay_Secret // backend secret
});

const app = express();

// Allowed origins (frontend + localhost for testing)
const allowedOrigins = [
    "https://course-forge-frontend-mz5sn4rkw-md-aquib-anwers-projects.vercel.app",
    "http://localhost:5173"
];

// CORS configuration
app.use(cors({
    origin: function(origin, callback) {
        if(!origin) return callback(null, true); // server-to-server
        if(allowedOrigins.includes(origin)) callback(null, true);
        else callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

// Middleware
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Test route
app.get("/", (req, res) => {
    res.send("Server is working");
});

// Import routes
import userRoutes from "./routes/user.js";
import courseRoutes from './routes/course.js';
import adminRoutes from './routes/admin.js';

// Use routes
app.use("/api", userRoutes);
app.use("/api", courseRoutes);
app.use("/api", adminRoutes);

// Port
const port = process.env.PORT || 5000;

// Start server and connect DB
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    connectDb(process.env.DB); // Pass your MongoDB URI from env
});
