// routes/transcribe.js
import express from "express";
import multer from "multer";
import { handleTranscribe } from "../controllers/transcribeController.js";

const router = express.Router();
const upload = multer(); // in-memory storage

// POST /transcribe
router.post("/transcribe", upload.single("audio"), handleTranscribe);

export default router;

