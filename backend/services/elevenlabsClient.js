// elevenlabsClient.js
import { ElevenLabsClient } from "elevenlabs";
import { XI_API_KEY } from "../config.js";

if (!XI_API_KEY) console.warn("Warning: ELEVENLABS_API_KEY missing in .env");

export const elevenlabs = new ElevenLabsClient({ apiKey: XI_API_KEY });


export async function transcribeBlob(blob, options = {}) {
  
  return elevenlabs.speechToText.convert({
    file: blob,
    model_id: "scribe_v1",
    language_code: "en",
    diarize:  false,
    tag_audio_events: false,
  });
}
