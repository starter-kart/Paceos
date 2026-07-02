import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini Schedule Parsing
  app.post("/api/schedule/parse", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const { scheduleText } = req.body;
      if (!scheduleText) {
        return res.status(400).json({ error: "scheduleText is required" });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an elite cricket performance planner.
Convert the user's schedule into structured JSON.
Identify:
days
time
task
duration
category
subtasks
workout
sets
reps
recovery
tactical cricket goals
study
prayer
meals
sleep
Return valid JSON only.
Never explain.
Never summarize.

User Schedule:
${scheduleText}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const jsonText = response.text;
      if (!jsonText) {
        throw new Error("Failed to generate response from Gemini");
      }

      res.json(JSON.parse(jsonText));
    } catch (error) {
      console.error("Error parsing schedule:", error);
      res.status(500).json({ error: "Failed to parse schedule" });
    }
  });

  // API Route for AI Coach Chat
  app.post("/api/coach/chat", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const { message, scheduleContext } = req.body;
      if (!message) {
        return res.status(400).json({ error: "message is required" });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an elite fast bowling AI coach. 
The user is talking to you about their training.
Context of their schedule: ${JSON.stringify(scheduleContext)}
Respond with motivation, adjustments to the schedule if they are injured or short on time, and elite coaching advice.
Keep responses concise, professional, and directly actionable.
User Message: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error("Error in coach chat:", error);
      res.status(500).json({ error: "Failed to communicate with coach" });
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
