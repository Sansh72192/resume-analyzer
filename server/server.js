import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import resumeRoutes from "./routes/resumeRoutes.js";

dotenv.config();

console.log("Starting server...");

const app = express();

// ✅ CORS (important for frontend)
app.use(cors({
  origin: "*"
}));

app.use(express.json());

// Routes
app.use("/api/resume", resumeRoutes);

console.log("MONGO_URI:", process.env.MONGO_URI);

// ✅ Use dynamic PORT (VERY IMPORTANT)
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.log("Mongo Error:", err));