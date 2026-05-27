import { useState, useEffect } from "react";
import { Play } from "lucide-react";

export default function PlayButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <button
      className={`fixed bottom-8 right-8 z-40 hidden lg:flex items-center gap-4 group cursor-pointer
        transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      aria-label="Watch Our Impact Story"
    >
      
      <div className="relative flex items-center justify-center w-16 h-16 transition-all duration-300 group-hover:scale-110 group-active:scale-95 group-hover:shadow-glow">
        
        <div className="absolute inset-0 rounded-full border-2 border-sage-400/40 animate-pulse-soft" />

        
        <div className="w-full h-full rounded-full bg-gradient-to-br from-sage-500 to-forest flex items-center justify-center shadow-glass">
          <Play className="w-6 h-6 text-white fill-white ml-0.5" />
        </div>
      </div>

      <div
        className="flex flex-col items-start transition-all duration-500 ease-out
          opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
      >
        <span className="text-sm text-white/70 leading-tight">Watch Our</span>
        <span className="text-sm font-semibold text-white leading-tight">
          Impact Story
        </span>
      </div>
    </button>
  );
}
