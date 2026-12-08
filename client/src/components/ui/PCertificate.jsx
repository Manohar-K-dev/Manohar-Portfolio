import { ArrowLeft, ArrowRight } from "lucide-react";
import React from "react";

const PCertificate = () => {
  return (
    <div className="w-full flex flex-col gap-6 rounded-2xl bg-white/70 p-4 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
      <div className="md:space-y-1">
        <h2 className="font-bold text-2xl md:text-3xl text-gray-900 font-hand">
          Certificate
        </h2>
        <div className="w-8 border-t-2 border-amber-400"></div>
      </div>
      <div className="relative w-full flex items-center justify-center">
        {/* Previous Button */}
        <button className="cursor-pointer absolute left-3 z-10 rounded-full bg-gray-200 p-2 md:hover:scale-110 transition">
          <ArrowLeft size={22} />
        </button>
        {/* Certificate Image */}
        <a
          href="/UIUX_certificate_Image.jpg"
          target="_blank"
          className="w-full max-w-[450px]"
        >
          <img
            src="/UIUX_certificate_Image.jpg"
            alt="UI/UX Certificate"
            className="w-full h-auto object-contain rounded-lg"
          />
        </a>
        {/* Next Button */}
        <button className="cursor-pointer absolute right-3 z-10 rounded-full bg-gray-200 p-2 md:hover:scale-110 transition">
          <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
};

export default PCertificate;
