// SentimentCard.jsx
import React from "react";

/*
  SentimentCard now displays plain sentiment text returned by the backend.
  No client-side interpretation or icons.
*/

const SentimentCard = ({ sentiment, sentimentLoading }) => {
  return (
    <div className="group relative bg-gradient-to-br from-purple-900/30 via-indigo-900/20 to-slate-900/40 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-purple-500/30 flex flex-col gap-5 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
      
      {/* Header */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.6)]" />
            {sentimentLoading && (
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            )}
          </div>
          <h3 className="text-xl font-bold bg-gradient-to-r from-purple-200 via-indigo-200 to-pink-200 bg-clip-text text-transparent">
            AI Analysis
          </h3>
        </div>
        <div className={`px-3 py-1 rounded-full border backdrop-blur-sm transition-all duration-300 ${
          sentiment 
            ? "bg-emerald-500/20 border-emerald-500/30" 
            : sentimentLoading
            ? "bg-amber-500/20 border-amber-500/30"
            : "bg-white/5 border-white/10"
        }`}>
          <span className={`text-xs font-medium ${
            sentiment ? "text-emerald-300" : sentimentLoading ? "text-amber-300" : "text-slate-300"
          }`}>
            {sentiment ? "Ready" : sentimentLoading ? "Processing" : "Awaiting"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-[100px] max-h-[200px] overflow-auto relative z-10">
        {sentimentLoading ? (
          <div className="flex flex-col items-center justify-center py-8 gap-4">
            <div className="relative">
              <svg className="w-10 h-10 animate-spin text-purple-400" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.2"></circle>
                <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8"></path>
              </svg>
              <div className="absolute inset-0 w-10 h-10 border-2 border-purple-400/30 rounded-full animate-ping" />
            </div>
            <span className="text-sm font-medium text-slate-300 animate-pulse">Analyzing sentiment...</span>
          </div>
        ) : sentiment ? (
          <div className="space-y-3">
            <div className="relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-sm">
              <p className="text-white font-semibold text-lg leading-relaxed">{sentiment}</p>
            </div>
            <p className="text-xs text-slate-400/70 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              This value is returned from your backend
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-slate-400/70 italic py-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span>No analysis yet — speak to get instant insights.</span>
          </div>
        )}
      </div>
      
      {/* Scroll gradient indicator */}
      {sentiment && sentiment.length > 150 && (
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-900/60 to-transparent pointer-events-none rounded-b-2xl" />
      )}
    </div>
  );
};

export default SentimentCard;
