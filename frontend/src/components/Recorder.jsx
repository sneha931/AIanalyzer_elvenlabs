// Recorder.jsx
import React from "react";

const Recorder = ({ recording, onStart, onStop }) => {
  return (
    <div className="lg:col-span-1 flex flex-col items-center gap-6">
      <div className="relative flex flex-col items-center">
        <button
          onClick={recording ? onStop : onStart}
          className={`w-32 h-32 sm:w-36 sm:h-36 rounded-full flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all duration-300 ${
            recording
              ? "bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 shadow-lg"
              : "bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 hover:scale-105 hover:shadow-lg active:scale-95"
          }`}
          aria-label={recording ? "Stop recording" : "Start recording"}
        >
          {recording ? (
            <svg className="w-12 h-12 sm:w-14 sm:h-14 text-white" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg className="w-12 h-12 sm:w-14 sm:h-14 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z" />
              <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
            </svg>
          )}
        </button>

        <div className="text-center mt-6 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Voice Assistant
          </h2>
          <p className="text-sm text-slate-300">
            {recording ? "Recording..." : "Tap to record • Release to analyze"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Recorder;
