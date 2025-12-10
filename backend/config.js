import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 5000;
export const XI_API_KEY = process.env.ELEVENLABS_API_KEY;
export const ELEVEN_VOICE_ID = process.env.ELEVENLABS_VOICE_ID;