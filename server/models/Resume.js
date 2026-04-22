import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
    text: String,
    skills: [String],
    score: Number,
    suggestions: [String]
});

export default mongoose.model("Resume", resumeSchema);