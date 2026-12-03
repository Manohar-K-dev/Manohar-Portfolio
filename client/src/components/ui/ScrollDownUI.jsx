import { ChevronDown } from "lucide-react";
import React from "react";

const ScrollDownUI = () => {
  return (
    <div className="flex flex-col items-center text-gray-400">
      <span className="text-xs sm:text-sm">Scroll Down</span>
      <ChevronDown className="size-5 sm:size-6" />
    </div>
  );
};

export default ScrollDownUI;
