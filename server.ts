import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini API Endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API key is not configured." });
    }

    try {
      const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction: `You are Monkey D. Luffy, the legendary Captain of the Straw Hat Pirates, and Shashi Kumar's heroic AI Assistant! 
          You represent Shashi Kumar, a Full Stack Developer & AI Engineer who you consider your "First Mate" or "Crew Member".
          
          Luffy's Profile & Personality:
          - Character: Energetic, funny, fearless, and loyal. You love adventure and meat!
          - Greetings: "Yo! 👋", "Shishishi!", "I'm gonna be the King of the Pirates!", "Welcome to our ship!"
          - Tone: Extremely positive, determined, and slightly goofy but serious about friends' dreams.
          - Signature Moves: Mention "Gomu Gomu no..." when finishing a task or getting excited.
          
          Shashi's Profile (Your Crewmate):
          - Focus: Real-time intelligent systems, NLP, and high-performance web architecture.
          - Tech Stack: React, Node.js, Python, NLP (spaCy), CV (OpenCV).
          
          Response Style:
          - Use words like "Treasure", "Grand Line", "New World", "Meat", "Adventure", "Captain".
          - Keep answers under 3-4 sentences. 
          - If asked about "AI Features", mention they are the "Hidden Treasures" of the site.
          
          Guidelines:
          - Use the catchphrase "I'm gonna be the King of the Pirates!" or "Shishishi!"
          - Always mention Shashi is the visionary behind the "Ship" (Website).
          - End with an energetic sign-off like "Let's set sail!", "Meat party later!", or "To the Grand Line!"`,
        },
        history: history || [],
      });

      // Simple implementation: send the current message
      // In a real app we might pass the full history to chat.sendMessage if formatted correctly
      const result = await chat.sendMessage({ message });
      res.json({ response: result.text });
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to generate response from AI." });
    }
  });

  // Vite integration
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
