// VoiceApp.jsx
import React, { useState, useRef, useEffect } from "react";
import Recorder from "./Recorder";
import TranscriptCard from "./TranscriptCard";
import SentimentCard from "./SentimentCard";
import StatusBadge from "./StatusBadge";

const VoiceApp = () => {
  // state + refs (same behaviour as before)
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);

  const [sentiment, setSentiment] = useState(null);
  const [sentimentLoading, setSentimentLoading] = useState(false);

  const [audioUrl, setAudioUrl] = useState(null);
  const audioRef = useRef(null);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  // start / stop recording
  const startRecording = async () => {
    setTranscript("");
    setSentiment(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        await handleTranscribe(blob);
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (err) {
      console.error("startRecording error:", err);
      alert("Unable to access microphone. Check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      try {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
      } catch (e) {
        console.warn("stopRecording:", e);
      }
      setRecording(false);
    }
  };

  // transcribe -> sentiment -> tts
  const handleTranscribe = async (audioBlob) => {
    setLoading(true);
    setSentiment(null);
    setTranscript("");
    try {
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      const transRes = await fetch("http://localhost:5000/transcribe", {
        method: "POST",
        body: formData,
      });

      if (!transRes.ok) {
        const txt = await transRes.text();
        throw new Error("Transcribe error: " + txt);
      }

      const transData = await transRes.json();
      const text = transData?.text ?? "";
      setTranscript(text || "");

      if (!text) {
        setSentiment("No transcript to analyze.");
        return;
      }

      await handleSentimentAndTTS(text);
    } catch (err) {
      console.error("handleTranscribe error:", err);
      setTranscript("Error while transcribing.");
      setSentiment(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSentimentAndTTS = async (text) => {
    setSentimentLoading(true);
    try {
      const sRes = await fetch("http://localhost:5000/sentiment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!sRes.ok) {
        const t = await sRes.text();
        throw new Error("Sentiment API error: " + t);
      }

      const sData = await sRes.json();
      const reply = sData?.sentiment ?? JSON.stringify(sData);
      // IMPORTANT: keep the backend's output exactly as-is
      setSentiment(reply);

      // call tts (we keep audio but do not show controls)
      const ttsRes = await fetch("http://localhost:5000/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: reply }),
      });

      if (!ttsRes.ok) {
        const errText = await ttsRes.text();
        console.error("TTS backend error:", errText);
        fallbackSpeak(reply);
        return;
      }

      const audioBlob = await ttsRes.blob();
      const url = URL.createObjectURL(audioBlob);

      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudioUrl(url);

      // attempt autoplay (may be blocked)
      new Audio(url).play().catch((e) => {
        console.warn("Autoplay blocked (fallback):", e);
      });
    } catch (err) {
      console.error("handleSentimentAndTTS error:", err);
      setSentiment("Error analyzing or speaking sentiment.");
      fallbackSpeak(typeof text === "string" ? text : JSON.stringify(text));
    } finally {
      setSentimentLoading(false);
    }
  };

  const fallbackSpeak = (text) => {
    if (!text) return;
    if ("speechSynthesis" in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
      } catch (e) {
        console.warn("speechSynthesis failed:", e);
      }
    } else {
      console.warn("No speechSynthesis available in this browser");
    }
  };

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        try {
          mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
        } catch {}
      }
    };
  }, [audioUrl]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -top-40 w-96 h-96 bg-gradient-to-br from-indigo-500/20 to-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-violet-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-5xl mx-auto relative z-10">
        <div className="relative bg-gradient-to-br from-slate-800/90 via-slate-800/80 to-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:via-transparent before:to-transparent before:pointer-events-none">
          {/* Decorative top accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          
          <div className="p-6 sm:p-8 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            <Recorder recording={recording} onStart={startRecording} onStop={stopRecording} />

            <div className="lg:col-span-2 grid grid-cols-1 gap-5 lg:gap-6">
              <TranscriptCard transcript={transcript} loading={loading} />
              <SentimentCard sentiment={sentiment} sentimentLoading={sentimentLoading} />
            </div>
          </div>

          <div className="border-t border-white/5 bg-gradient-to-r from-transparent via-white/5 to-transparent px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span className="text-xs text-slate-400/80 leading-relaxed">Allow microphone access for the best experience • Use headphones to avoid echo</span>
            <div className="self-end sm:self-auto">
              <StatusBadge loading={loading} recording={recording} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceApp;
