// StatusBadge.jsx
import React from "react";

const StatusBadge = ({ loading, recording }) => {
  const getStatusConfig = () => {
    if (loading) {
      return {
        text: "Processing...",
        bgColor: "bg-amber-500/20",
        borderColor: "border-amber-500/40",
        textColor: "text-amber-300",
        dotColor: "bg-amber-400",
        pulse: true
      };
    }
    if (recording) {
      return {
        text: "Recording...",
        bgColor: "bg-red-500/20",
        borderColor: "border-red-500/40",
        textColor: "text-red-300",
        dotColor: "bg-red-400",
        pulse: true
      };
    }
    return {
      text: "Idle",
      bgColor: "bg-slate-500/20",
      borderColor: "border-slate-500/30",
      textColor: "text-slate-300",
      dotColor: "bg-slate-400",
      pulse: false
    };
  };

  const config = getStatusConfig();

  return (
    <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full ${config.bgColor} border ${config.borderColor} backdrop-blur-sm transition-all duration-300 shadow-lg`}>
      <div className="relative">
        <div className={`w-2 h-2 rounded-full ${config.dotColor} ${config.pulse ? 'animate-pulse' : ''}`} />
        {config.pulse && (
          <div className={`absolute inset-0 w-2 h-2 rounded-full ${config.dotColor} animate-ping opacity-75`} />
        )}
      </div>
      <span className={`text-xs font-semibold ${config.textColor} tracking-wide`}>
        {config.text}
      </span>
    </div>
  );
};

export default StatusBadge;
