// backend/openrouterClient.js
import fetch from "node-fetch";

const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = process.env.OPENROUTER_MODEL_ID;

export async function analyzeText(text) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: "Give a simple sentiment: Positive, Negative, or Neutral with one reason in english only without any extra question or answer just give positive,negative or neutral and why  ." },
        { role: "user", content: text }
      ],
      temperature: 0.0
    })
  });

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "No response";
}
