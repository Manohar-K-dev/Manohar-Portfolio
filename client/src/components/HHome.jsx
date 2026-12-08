import React from "react";
import { Link } from "react-router-dom";
import LAuthor from "./ui/LAuthor";

const HHome = () => {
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

      <div className="flex flex-col items-center mt-30">
        <h1
          className="font-hand font-bold text-7xl md:text-7xl mb-4 cursor-pointer"
          title="மனோகர்"
        >
          Manohar
        </h1>
        <p className="font-bold text-2xl md:text-5xl lg:text-7xl mb-8">
          Full-Stack <span className="text-amber-400">Developer</span>
        </p>
        {/* <p className="w-5xl mb-16 text-gray-500 text-center"> */}
        <p className="w-80 lg:w-4xl text-[10px] sm:text-xs lg:text-base mb-16 text-gray-500 text-center flex flex-col">
          Full-Stack Developer focused on building modern, fast, and
          user-friendly web applications with clean, efficient code and{" "}
          <span className="hidden sm:block">seamless user experiences.</span>
        </p>
        <div className="flex gap-4 lg:gap-14">
          <Link
            to={"/portfolio"}
            className="text-xs md:text-base border rounded-lg px-8 py-2 cursor-pointer md:hover:text-amber-600 md:hover:bg-amber-100 bg-amber-400 md:bg-transparent transition-all duration-300"
          >
            Portfolio
          </Link>
          <Link
            // to={"/freelance"}
            to={"/portfolio"}
            className="text-xs md:text-base border rounded-lg px-8 py-2 cursor-pointer md:hover:text-violet-600 md:hover:bg-violet-100 bg-violet-400 md:bg-transparent transition-all duration-300"
          >
            Freelance
          </Link>
        </div>
        <LAuthor />
      </div>
    </>
  );
};

export default HHome;
