import React from "react";
import PHomeCard from "./ui/PHomeCard";
import { SiHey } from "react-icons/si";
import { ArrowRight, MoveRight } from "lucide-react";
import PCount from "./ui/PCount";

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

      <div className="flex justify-center mt-20 mb-30">
        <div>
          <span className="font-hand flex gap-2 items-center text-xl mb-4 ml-5">
            Hi I'm <SiHey className="text-amber-400 text-2xl" />
          </span>
          <h1
            className="font-hand font-bold text-4xl md:text-8xl mb-4 cursor-pointer"
            title="மனோகர்"
          >
            Manohar
          </h1>
          <p className="font-bold text-2xl md:text-5xl lg:text-7xl mb-8">
            Full-Stack Develop<span className="text-amber-400">er</span>
          </p>
          <p className="flex flex-col text-shadow-sm w-80 lg:w-4xl text-[8px] sm:text-xs lg:text-base mb-12 text-gray-500">
            I build modern, fast, and user-friendly web applications{" "}
            <span>with clean code seamless experiences.</span>
          </p>
          <div className="flex gap-4 lg:gap-14">
            <button className="flex items-center gap-6 md:hover:scale-105 text-xs md:text-base rounded-lg px-10 py-4 cursor-pointer text-white bg-amber-400 transition-all duration-300 ease-out">
              Hire Me <ArrowRight />
            </button>
            <button className="flex items-center gap-6 text-xs md:text-base border rounded-lg px-10 py-4 cursor-pointer md:hover:text-white md:hover:bg-amber-400 transition-all duration-300 ease-out">
              View Projects <ArrowRight />
            </button>
          </div>
          <PCount />
        </div>
        <PHomeCard />
      </div>
    </>
  );
};

export default PHome;
