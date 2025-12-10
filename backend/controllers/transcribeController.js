// transcribeController.js
import { bufferToBlob } from "../utils/blobHelper.js";
import { transcribeBlob } from "../services/elevenlabsClient.js";

/**
 * Controller: handle POST /transcribe
 * Expects multipart/form-data field "audio" (multer single)
 */
export async function handleTranscribe(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No audio received (expecting field 'audio')" });
    }

    console.log("Received audio:", {
      name: req.file.originalname,
      size: req.file.size,
      mime: req.file.mimetype,
    });

    // Convert to Blob and call ElevenLabs SDK
    const audioBlob = bufferToBlob(req.file.buffer, req.file.mimetype || "audio/webm");

    const sttResponse = await transcribeBlob(audioBlob, {
      model_id: "scribe_v1",
      language_code: "en",        
      diarize: false,
      tag_audio_events: false,
    });

    const transcript = sttResponse?.text ?? sttResponse?.transcript ?? "";

    return res.json({ text: transcript, raw: sttResponse });
  } catch (err) {
    console.error("STT Error:", err);
    const message = err?.message ?? String(err);
    return res.status(500).json({ error: "STT failed", details: message });
  }
}
