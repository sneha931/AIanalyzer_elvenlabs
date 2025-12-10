// backend/routes/sentiment.js
import express from "express";
import { analyzeText } from "../controllers/openaiClient.js";

const router = express.Router();

router.post("/sentiment", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "No text provided" });

    const sentiment = await analyzeText(text);
    res.json({ sentiment });

  } catch (err) {
    console.error("Sentiment error:", err);
    res.status(500).json({ error: "LLM Error", detail: err.message });
  }
});

export default router;
