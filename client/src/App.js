import { useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Upload a file first");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/resume/upload",
        formData
      );
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // 📊 Chart Data
  const chartData = {
    labels: result?.jobMatches?.map(j => j.role) || [],
    datasets: [
      {
        label: "Job Match %",
        data: result?.jobMatches?.map(j => j.match) || [],
        backgroundColor: "#00bcd4",
      },
    ],
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "40px",
        background: "#121212",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center" }}>🚀 AI Resume Analyzer</h1>

      {/* Upload UI */}
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <div
          style={{
            border: "2px dashed #555",
            padding: "30px",
            borderRadius: "10px",
            background: "#1e1e1e",
            cursor: "pointer",
            width: "320px",
            margin: "auto",
          }}
          onClick={() => document.getElementById("fileInput").click()}
        >
          <p>📄 Click or Drag Resume</p>
          <small>PDF only</small>
        </div>

        <input
          id="fileInput"
          type="file"
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />

        {file && <p style={{ marginTop: "10px" }}>✅ {file.name}</p>}

        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#00bcd4",
            color: "#000",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {loading ? "Uploading..." : "🚀 Upload Resume"}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div
          style={{
            marginTop: "40px",
            background: "#1e1e1e",
            padding: "20px",
            borderRadius: "10px",
            maxWidth: "700px",
            marginInline: "auto",
          }}
        >
          <h2 style={{ color: "#00e676" }}>
            🎯 Best Fit: {result.bestMatch?.role} ({result.bestMatch?.match}%)
          </h2>

          <h2>Score: {result.score}</h2>

          {/* Score bar */}
          <div
            style={{
              height: "10px",
              background: "#333",
              borderRadius: "5px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: `${result.score}%`,
                height: "100%",
                background: "#00e676",
                borderRadius: "5px",
              }}
            />
          </div>

          {/* Skills */}
          <h3>🧠 Skills</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {result.skills?.map((skill, i) => (
              <span
                key={i}
                style={{
                  background: "#00bcd4",
                  color: "#000",
                  padding: "5px 10px",
                  borderRadius: "5px",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* 📊 Chart */}
          <h3 style={{ marginTop: "20px" }}>📊 Job Match Chart</h3>
          <Bar data={chartData} />

          {/* Suggestions */}
          <h3 style={{ marginTop: "20px" }}>💡 Suggestions</h3>
          <ul>
            {result.suggestions?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;