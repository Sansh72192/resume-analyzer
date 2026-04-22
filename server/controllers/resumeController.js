import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

import Resume from "../models/Resume.js";
import { analyzeText } from "../utils/analyzer.js";

export const uploadResume = async (req, res) => {
  try {
    // ✅ Check file
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // 📄 Read uploaded file
    const dataBuffer = fs.readFileSync(req.file.path);

    // 🔥 FIX: Convert Buffer → Uint8Array
    const uint8Array = new Uint8Array(dataBuffer);

    // 📘 Load PDF
    const loadingTask = pdfjsLib.getDocument({ data: uint8Array });
    const pdf = await loadingTask.promise;

    let text = "";

    // 📄 Extract text from all pages
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const strings = content.items.map(item => item.str);
      text += strings.join(" ") + "\n";
    }

    // 🧠 Analyze text (FREE logic)
    const result = analyzeText(text);

    // 💾 Save to MongoDB
    const resume = await Resume.create({
      text,
      skills: result.skills,
      score: result.score,
      suggestions: result.suggestions,
    });

    // 📤 Send response
    res.json(resume);

  } catch (err) {
    console.error("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};