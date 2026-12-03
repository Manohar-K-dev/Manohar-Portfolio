import { useEffect, useState } from "react";
import LAuthor from "./ui/LAuthor";

const Loading = () => {
  const [showPaint, setShowPaint] = useState(false);
  const [paintProgress, setPaintProgress] = useState(0);

  useEffect(() => {
    const nameTimer = setTimeout(() => {
      setShowPaint(true);
    }, 800);

    return () => clearTimeout(nameTimer);
  }, []);

  useEffect(() => {
    if (showPaint && paintProgress < 100) {
      const interval = setInterval(() => {
        setPaintProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 15);

      return () => clearInterval(interval);
    }
  }, [showPaint, paintProgress]);

  return (
    <>
      {/* Keyframe */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes fadeOut {
            from { opacity: 1; transform: scale(1); }
            to { opacity: 0; transform: scale(1.05); }
          }
          @Keyframes load {
            0% {left: 0px;}
            50% {left: 100px;}
            100% {left: 0px;}
          }
        `}
      </style>

      <div className="min-h-screen flex flex-col items-center justify-center gap-8 bg-white select-none">
        <div className="w-60 sm:w-64 md:w-72 lg:w-96 relative">
          <div className="absolute">
            <img src="/mano-pencil-use.png" alt="மனோகர்" />
          </div>
          <div style={{ clipPath: `inset(0 ${100 - paintProgress}% 0 0)` }}>
            <img
              src="/paint.png"
              alt="Paint"
              className="relative left-3 lg:left-5"
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="relative w-48 h-1.5 bg-gray-400 rounded-full flex items-center justify-center">
            <span className="absolute mx-1.5 w-20 h-1.5 bg-black rounded-full animate-[load_3s_ease-in-out_infinite]"></span>
          </span>
          <p className="text-muted-foreground">Warming up the oils…</p>
        </div>
        <LAuthor />
      </div>
    </>
  );
};

export default Loading;
