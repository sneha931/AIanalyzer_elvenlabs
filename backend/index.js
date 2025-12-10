
import express from "express";
import cors from "cors";
import transcribeRouter from "./routes/transcribe.js";
import sentimentRouter from "./routes/sentiment.js";
import ttsRouter from "./routes/tts.js";
import { PORT } from "./config.js";

const app = express();
app.use(cors());
app.use(express.json());


app.use("/", ttsRouter);

app.use("/", transcribeRouter);
app.use("/", sentimentRouter);


app.get("/", (req, res) => res.send("STT server running"));

app.listen(PORT, () => {
  console.log(`STT server running at http://localhost:${PORT}`);
});
