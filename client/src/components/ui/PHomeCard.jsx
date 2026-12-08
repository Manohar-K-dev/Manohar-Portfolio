import { CodeXml, Zap } from "lucide-react";
import React from "react";

const PHomeCard = () => {
  return (
    <div className="relative w-full md:overflow-hidden select-none">
      {/* ── Blob SVG ── */}
      <svg
        viewBox="120 0 500 480"
        xmlns="http://www.w3.org/2000/svg"
        className="md:absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {/* Filled peach blob */}
        <path
          d="M 370,50
             C 480,30  570,80  590,170
             C 615,270 570,370 490,410
             C 410,452 300,450 230,400
             C 155,348 130,255 150,170
             C 168,90  260,72  370,50 Z"
          fill="#f5e2c8"
        />

        {/* Outer dashed arc */}
        <path
          d="M 540,90
             C 600,130 630,200 615,275
             C 598,355 545,415 470,440"
          fill="none"
          stroke="#e8c89a"
          strokeWidth="1.5"
          strokeDasharray="6,5"
          strokeLinecap="round"
        />

        {/* Inner dashed arc */}
        <path
          d="M 340,68
             C 430,50  510,85  545,160
             C 578,232 565,325 510,378
             C 455,432 368,448 292,420
             C 215,392 180,315 190,235"
          fill="none"
          stroke="#e8c89a"
          strokeWidth="1.2"
          strokeDasharray="5,6"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>

      {/* ── Code Editor Card ── */}
      <div
        className="absolute z-10 rounded-2xl overflow-hidden bg-[#1e2535] left-10 top-12 md:left-1/2 md:top-1/2 transform md:-translate-x-1/2 md:-translate-y-1/2 md:w-[350px] md:h-[300px] shadow-[0_18px_55px_rgba(0,0,0,0.18)]"
      // md:style={{
      //   left: "50%",
      //   top: "50%",
      //   transform: "translate(-42%, -52%)",
      //   width: 350,
      //   height: 300,
      //   boxShadow: "0 18px 55px rgba(0,0,0,0.18)",
      // }}
      >
        {/* macOS title bar */}
        <div
          className="flex items-center gap-1.5 px-4 py-2.5"
          style={{ background: "#252d3d" }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>

        {/* Code */}
        <div
          className="px-3 py-4 md:px-6 md:py-8 text-[10px] md:text-[14px] leading-[1.8]"
          style={{ fontFamily: "'Fira Code', 'Courier New', monospace" }}
        >
          <div>
            <span style={{ color: "#c792ea" }}>const</span>
            <span style={{ color: "#d6deeb" }}> developer </span>
            <span style={{ color: "#8b92a5" }}>{"= {"}</span>
          </div>
          <div className="pl-5">
            <span style={{ color: "#82aaff" }}>name</span>
            <span style={{ color: "#8b92a5" }}>: </span>
            <span style={{ color: "#c3e88d" }}>"Manohar"</span>
            <span style={{ color: "#8b92a5" }}>,</span>
          </div>
          <div className="pl-5">
            <span style={{ color: "#82aaff" }}>role</span>
            <span style={{ color: "#8b92a5" }}>: </span>
            <span style={{ color: "#c3e88d" }}>"Full-Stack Developer"</span>
            <span style={{ color: "#8b92a5" }}>,</span>
          </div>
          <div className="pl-5">
            <span style={{ color: "#82aaff" }}>passion</span>
            <span style={{ color: "#8b92a5" }}>: </span>
            <span style={{ color: "#c3e88d" }}>"Building real-world</span>
          </div>
          <div className="pl-12">
            <span style={{ color: "#c3e88d" }}>solutions"</span>
            <span style={{ color: "#8b92a5" }}>,</span>
          </div>
          <div>
            <span style={{ color: "#8b92a5" }}>{"};  "}</span>
          </div>
          <div className="mt-2.5">
            <span style={{ color: "#c792ea" }}>let</span>
            <span style={{ color: "#d6deeb" }}>'s build something </span>
            <span style={{ color: "#ffcb6b" }}>amazing</span>
            <span style={{ color: "#8b92a5" }}>!</span>
          </div>
        </div>
      </div>

      {/* ── Badge: Clean Code (top-left) ── */}
      <div
        className="absolute z-20 top-0 md:top-10 md:left-0 bg-white rounded-lg flex items-center gap-2.5 px-2 py-3 border border-gray-100"
        style={{ boxShadow: "0 4px 18px rgba(0,0,0,0.09)" }}
      >
        <div className="w-4 h-4 md:w-8 md:h-8 rounded-full flex items-center md:bg-gray-100 justify-center shrink-0">
          <CodeXml />
        </div>
        <div>
          <p className="text-[10px] md:text-xs font-semibold text-gray-800 text-shadow-sm leading-tight">
            Clean Code
          </p>
          <p className="text-[8px] text-gray-400 leading-tight mt-0.5">
            Better Solutions
          </p>
        </div>
      </div>

      {/* ── Badge: Fast Performance (bottom-right) ── */}
      <div
        className="absolute z-20 bottom-0 md:bottom-10 right-0 bg-white rounded-lg flex items-center gap-2.5 px-3 py-2 border border-gray-100"
        style={{
          boxShadow: "0 4px 18px rgba(0,0,0,0.09)",
        }}
      >
        <div className="w-4 h-4 md:w-8 md:h-8 rounded-full flex items-center md:bg-gray-100 justify-center shrink-0">
          <Zap />
        </div>
        <div>
          <p className="text-[10px] md:text-xs font-semibold text-gray-800 text-shadow-sm leading-tight">
            Fast Performance
          </p>
          <p className="text-[8px] md:text-[10px] text-gray-400 leading-tight mt-0.5">
            Great Experience
          </p>
        </div>
      </div>
    </div>
  );
};

export default PHomeCard;
