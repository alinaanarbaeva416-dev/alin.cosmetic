import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/beauty-consultant", async (req, res) => {
    try {
      const { query, skinType, concerns } = req.body;
      
      const prompt = `Сиз alin.cosmetic_ дүкөнүнүн профессионал сулуулук кеңешчисисиз. 
      Колдонуучунун терисинин түрү: ${skinType || 'Белгисиз'}. 
      Көйгөйлөрү: ${concerns || 'Жок'}.
      Суроосу: ${query}
      
      Жоопту кыргыз тилинде, абдан сылык, заманбап жана пайдалуу кеңештер менен бериңиз. 
      Косметикалык каражаттарды туура колдонуу боюнча сунуштарды кошуңуз.
      Жоопту Markdown форматында бериңиз.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: "Сиз жогорку деңгээлдеги косметика дүкөнүнүн AI-консультантысыз. Сиздин максатыңыз - колдонуучуларга териге кам көрүү боюнча эксперттик кеңеш берүү.",
        }
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Жасалма интеллект жооп бере алган жок. Сураныч, кийинчерээк кайталаңыз." });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
