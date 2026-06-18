import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// Port and host specifications
const PORT = 3000;
const HOST = "0.0.0.0";

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini client lazily or if key is present
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined in environment variables.");
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API handler for coaching analytics
  app.post("/api/analyze", async (req, res) => {
    try {
      const { progress } = req.body;
      if (!progress) {
        return res.status(400).json({ error: "Progress data is required." });
      }

      console.log("Analyzing daily progress for Misnah...");

      const ai = getGeminiClient();
      if (!ai) {
        // Fallback analysis if Gemini is not set up / key is missing
        return res.json({
          coachFeedback: `Hi Misnah! Your coach is running in offline mode. Let's do a quick analysis of your day: 
Your overall score is ${progress.scores?.overall ?? 0}%. You drank ${progress.waterDrank ?? 0}/17 glasses of water and completed ${progress.tasks?.filter((t: any) => t.completed).length ?? 0}/${progress.tasks?.length ?? 0} tasks! 
Keep pushing, maintain your faith with pure discipline, and make sure to complete all prayers today. Let's make tomorrow even stronger!`,
        });
      }

      const completedCount = progress.tasks?.filter((t: any) => t.completed).length ?? 0;
      const totalCount = progress.tasks?.length ?? 0;
      const waterCount = progress.waterDrank ?? 0;
      const savingsStatus = progress.savingsDeposited ? "Deposited ₹150 GPay savings successfully" : "GPay Savings ₹150 not deposited yet";

      const prompt = `You are Misnah's premium personal life coach, routine manager, faith advisor, and productivity assistant for her "Daily Fit" app.
Analyze Misnah's daily performance based on these metrics:
- Overall Score: ${progress.scores?.overall}%
- Productivity Score: ${progress.scores?.productivity}%
- Discipline Score: ${progress.scores?.discipline}%
- Faith Score: ${progress.scores?.faith}%
- Health Score: ${progress.scores?.health}%
- Family Score: ${progress.scores?.family}%
- Savings Score: ${progress.scores?.savings}%
- Completed ${completedCount}/${totalCount} tasks
- Water consumed: ${waterCount} / 17 glasses (Goal: 17 glasses)
- Savings status: ${savingsStatus}

Analyze her performance with high-energy, premium-tone coaching. Speak directly and affectionately, yet firm ("Hi Misnah!"). 
Comment briefly on her Faith consistency, Health (Water & Protein), and Productivity (Internship, Skillmount class, etc.). 
Give 3 precise, actionable coaching notes to level up her routines. Keep the response compact (around 150-200 words), motivating, and inspiring.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      const text = response.text || "Keep striving for greatness, Misnah!";
      return res.json({ coachFeedback: text });
    } catch (error: any) {
      console.error("Gemini analysis error:", error);
      return res.status(500).json({
        error: "Failed to generate coaching suggestions.",
        details: error.message,
      });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server starting on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
