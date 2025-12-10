// src/routes/tts.js
import express from "express";
import fetch from "node-fetch";

const router = express.Router();

const XI_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID;

// Helper to stream/fetch and return audio
router.post("/tts", async (req, res) => {
  try {
    if (!XI_KEY) {
      console.error("Missing ELEVENLABS_API_KEY");
      return res.status(500).json({ error: "Missing ELEVENLABS_API_KEY on server" });
    }
    if (!VOICE_ID) {
      console.error("Missing ELEVENLABS_VOICE_ID");
      return res.status(500).json({ error: "Missing ELEVENLABS_VOICE_ID on server" });
    }

    const { text } = req.body;
    if (!text || !String(text).trim()) {
      return res.status(400).json({ error: "No text provided" });
    }

    // Build ElevenLabs request body (convert endpoint)
    const payload = {
      text: String(text),
      model_id: "eleven_multilingual_v2", 
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75
      }
    };

    const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream`;

    // Call ElevenLabs REST API
    const llResp = await fetch(url, {
      method: "POST",
      headers: {
        "xi-api-key": XI_KEY,
        "Content-Type": "application/json",
        Accept: "audio/mpeg" // ask for audio
      },
      body: JSON.stringify(payload),
    });

    // If ElevenLabs returns an error (JSON), parse and return helpful message
    const contentType = llResp.headers.get("content-type") || "";
    if (!llResp.ok) {
      let bodyText = await llResp.text().catch(() => "<could not read body>");
      // try to parse JSON body for better error info
      try {
        const json = JSON.parse(bodyText);
        bodyText = JSON.stringify(json, null, 2);
      } catch (e) { /* not JSON */ }

      console.error("ElevenLabs TTS error:", llResp.status, bodyText);
      return res.status(502).json({
        error: "ElevenLabs TTS request failed",
        status: llResp.status,
        details: bodyText,
      });
    }

    // If response is audio (stream), pipe it back
    if (contentType.includes("audio/") || contentType.includes("application/octet-stream")) {
      // Get arrayBuffer and send as audio/mpeg
      const arrayBuffer = await llResp.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      res.setHeader("Content-Type", "audio/mpeg");
      // Optional: set caching headers or Content-Disposition if you want download
      return res.send(buffer);
    }

    // Unexpected: success but not audio (return raw)
    const textBody = await llResp.text().catch(() => "<no body>");
    console.error("ElevenLabs returned non-audio content-type:", contentType, textBody);
    return res.status(502).json({
      error: "ElevenLabs returned non-audio response",
      contentType,
      body: textBody,
    });

  } catch (err) {
    console.error("TTS route error:", err);
    return res.status(500).json({ error: "TTS failed", details: err?.message ?? String(err) });
  }
});

export default router;
