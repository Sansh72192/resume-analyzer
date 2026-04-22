import { SKILLS } from "./skills.js";

// Job roles
const JOBS = {
  "Frontend Developer": ["react", "javascript", "css", "html"],
  "Backend Developer": ["node", "express", "mongodb", "api"],
  "Full Stack Developer": ["react", "node", "mongodb", "javascript"],
};

// Helper
const countOccurrences = (text, keyword) => {
  const regex = new RegExp(keyword, "g");
  const matches = text.match(regex);
  return matches ? matches.length : 0;
};

export const analyzeText = (text) => {
  const lowerText = text.toLowerCase();

  // 🔹 1. Extract skills
  const foundSkills = SKILLS.filter(skill =>
    lowerText.includes(skill)
  );

  // 🔹 2. REALISTIC SCORING SYSTEM
  let score = 0;

  // Skills (max 40)
  score += Math.min(foundSkills.length * 5, 40);

  // Sections (max 40)
  if (lowerText.includes("project")) score += 10;
  if (lowerText.includes("experience")) score += 10;
  if (lowerText.includes("internship")) score += 10;
  if (lowerText.includes("education")) score += 10;

  // Depth bonus (max 10)
  foundSkills.forEach(skill => {
    score += Math.min(countOccurrences(lowerText, skill), 2);
  });

  // Resume length (max 10)
  if (text.length > 500) score += 5;
  if (text.length > 1000) score += 5;

  if (score > 100) score = 100;

  // 🔹 3. Suggestions
  let suggestions = [];

  if (foundSkills.length < 5) {
    suggestions.push("Add more relevant technical skills.");
  }

  if (!lowerText.includes("project")) {
    suggestions.push("Include a projects section with real-world work.");
  }

  if (!lowerText.includes("experience")) {
    suggestions.push("Add work experience or internships.");
  }

  if (!lowerText.includes("linkedin")) {
    suggestions.push("Add LinkedIn profile link.");
  }

  if (!lowerText.includes("github")) {
    suggestions.push("Add GitHub portfolio.");
  }

  if (text.length < 400) {
    suggestions.push("Resume is too short. Add more details.");
  }

  // 🔹 4. Job Matching
  const jobMatches = Object.keys(JOBS).map(job => {
    const requiredSkills = JOBS[job];

    const matchCount = requiredSkills.filter(skill =>
      lowerText.includes(skill)
    ).length;

    const percent = Math.round(
      (matchCount / requiredSkills.length) * 100
    );

    return {
      role: job,
      match: percent
    };
  });

  // 🔥 5. Best Match
  const bestMatch = jobMatches.sort((a, b) => b.match - a.match)[0];

  return {
    skills: foundSkills,
    score,
    suggestions,
    jobMatches,
    bestMatch   // ⭐ NEW FEATURE
  };
};