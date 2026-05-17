import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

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

    const result = await chat.sendMessage({ message });
    res.status(200).json({ response: result.text });
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to generate response from AI." });
  }
}
