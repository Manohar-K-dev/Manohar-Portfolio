import React from "react";
import PHomeCard from "./ui/PHomeCard";
import { SiHey } from "react-icons/si";
import { ArrowRight, MoveRight } from "lucide-react";

const PHome = () => {
  return (
    <>
      <style>
        {`@keyframes btn {
      0% {
      transform: translate(-50%, 0%);
      }
      50% {
      transform: translate(-50%, 15%);
      }
      100% {
      transform: translate(-50%, 0%);
      }
      }`}
      </style>

      <div className="md:flex md:justify-center mt-10 md:mt-20 mb-16 md:mb-30 space-y-10 md:space-y-0">
        <div>
          <span className="font-hand flex gap-2 items-center text-xl mb-4 ml-1 md:ml-5">
            Hi I'm <SiHey className="text-amber-400 text-2xl" />
          </span>
          <h1
            className="font-hand font-bold text-5xl md:text-8xl mb-4 cursor-pointer"
            title="மனோகர்"
          >
            Manohar
          </h1>
          <p className="font-bold text-2xl md:text-5xl lg:text-7xl mb-8">
            Full-Stack Develop<span className="text-amber-400">er</span>
          </p>
          <p className="flex flex-col text-shadow-sm w-80 lg:w-4xl text-[12px] lg:text-base mb-12 text-gray-500">
            I build modern, fast, and user-friendly web applications{" "}
            <span>with clean code seamless experiences.</span>
          </p>
          <div className="hidden md:flex justify-evenly md:justify-start gap-2 md:gap-4 lg:gap-14">
            <button className="flex items-center gap-3 md:gap-6 md:hover:scale-105 text-xs md:text-base rounded-lg px-4 py-2 md:px-10 md:py-4 cursor-pointer text-white bg-amber-400 transition-all duration-300 ease-out">
              Hire Me <ArrowRight />
            </button>
            <button className="flex items-center gap-3 md:gap-6 text-xs md:text-base border rounded-lg px-4 py-2 md:px-10 md:py-4 cursor-pointer md:hover:text-white md:hover:bg-amber-400 transition-all duration-300 ease-out">
              View Projects <ArrowRight />
            </button>
          </div>
          <div className="hidden md:flex text-center gap-2 md:gap-8 mt-8 md:mt-16">
            <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-1 md:pr-4">
              <h3 className="text-amber-400 font-bold text-sm md:text-2xl">05+</h3>
              <p className="text-[10px] md:text-sm text-gray-400">Projects Completed</p>
            </div>
            <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-1 md:pr-4">
              <h3 className="text-amber-400 font-bold text-sm md:text-2xl">10+</h3>
              <p className="text-[10px] md:text-sm text-gray-400">Technologies</p>
            </div>
            <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-1 md:pr-4">
              <h3 className="text-amber-400 font-bold text-sm md:text-2xl">100+</h3>
              <p className="text-[10px] md:text-sm text-gray-400">Hours Of Code</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="text-amber-400 font-bold text-sm md:text-2xl">Always</h3>
              <p className="text-[10px] md:text-sm text-gray-400">Learning</p>
            </div>
          </div>
        </div>
        <PHomeCard />
        {/* Mobile Screen */}
        <div className="flex justify-evenly md:hidden md:justify-start gap-2 md:gap-4 lg:gap-14">
          <button className="flex items-center gap-3 md:gap-6 md:hover:scale-105 text-xs md:text-base rounded-lg px-6 py-3 md:px-10 md:py-4 cursor-pointer text-white bg-amber-400 transition-all duration-300 ease-out">
            Hire Me <ArrowRight className="size-4" />
          </button>
          <button className="flex items-center gap-3 md:gap-6 text-xs md:text-base border rounded-lg px-6 py-3 md:px-10 md:py-4 cursor-pointer md:hover:text-white md:hover:bg-amber-400 transition-all duration-300 ease-out">
            View Projects <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="flex text-center gap-2 md:hidden md:gap-8 mt-8 md:mt-16">
          <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-1 md:pr-4">
            <h3 className="text-amber-400 font-bold text-sm md:text-2xl">05+</h3>
            <p className="text-[10px] md:text-sm text-gray-400">Projects Completed</p>
          </div>
          <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-1 md:pr-4">
            <h3 className="text-amber-400 font-bold text-sm md:text-2xl">10+</h3>
            <p className="text-[10px] md:text-sm text-gray-400">Technologies</p>
          </div>
          <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-1 md:pr-4">
            <h3 className="text-amber-400 font-bold text-sm md:text-2xl">100+</h3>
            <p className="text-[10px] md:text-sm text-gray-400">Hours Of Code</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <h3 className="text-amber-400 font-bold text-sm md:text-2xl">Always</h3>
            <p className="text-[10px] md:text-sm text-gray-400">Learning</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PHome;
