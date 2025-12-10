// TranscriptCard.jsx
import React from "react";

const TranscriptCard = ({ transcript, loading }) => {
  return (
    <div className="group relative bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-white/15 min-h-[180px] max-h-[280px] overflow-hidden">
      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.6)]" />
          <h3 className="text-xl font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
            Transcript
          </h3>
        </div>
        <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
          <span className="text-xs font-medium text-slate-300">
            {transcript ? `${transcript.length} chars` : "Empty"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-slate-100 text-base leading-relaxed whitespace-pre-wrap min-h-[100px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <div className="relative">
              <svg className="w-12 h-12 animate-spin text-indigo-400" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.2"></circle>
                <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8"></path>
              </svg>
              <div className="absolute inset-0 w-12 h-12 border-2 border-indigo-400/30 rounded-full animate-ping" />
            </div>
            <span className="text-sm font-medium text-slate-300 animate-pulse">Transcribing your voice...</span>
          </div>
        ) : (
          <div className="relative">
            {transcript ? (
              <p className="text-slate-100 leading-relaxed">{transcript}</p>
            ) : (
              <div className="flex items-center gap-2 text-slate-400/70 italic">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Press the microphone to begin speaking.</span>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Scroll gradient indicator */}
      {transcript && transcript.length > 200 && (
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-800/60 to-transparent pointer-events-none rounded-b-2xl" />
      )}
    </div>
  );
};

export default TranscriptCard;
