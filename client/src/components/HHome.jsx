import React from "react";
import { Link } from "react-router-dom";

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
          className="font-hand font-bold text-4xl md:text-7xl mb-4 cursor-pointer"
          title="மனோகர்"
        >
          Manohar
        </h1>
        <p className="font-bold text-2xl md:text-5xl lg:text-7xl mb-8">
          Full-Stack Develop<span className="text-amber-400">er</span>
        </p>
        {/* <p className="w-5xl mb-16 text-gray-500 text-center"> */}
        <p className="w-80 lg:w-4xl text-[8px] sm:text-xs lg:text-base mb-16 text-gray-500 text-center flex flex-col">
          Full-Stack Developer focused on building modern, fast, and
          user-friendly web applications with clean, efficient code and{" "}
          <span className="hidden sm:block">seamless user experiences.</span>
        </p>
        <div className="flex gap-4 lg:gap-14">
          {/* <button className="text-xs md:text-base border rounded-lg px-8 py-2 cursor-pointer hover:border-amber-400 hover:text-amber-400 transition-all duration-300 ease-out">
            Hire Me
          </button> */}
          <Link
            to={"/portfolio"}
            className="text-xs md:text-base border rounded-lg px-8 py-2 cursor-pointer hover:text-amber-600 hover:bg-amber-100 transition-all duration-300"
          >
            Portfolio
          </Link>
          <Link
            // to={"/freelance"}
            to={"/portfolio"}
            className="text-xs md:text-base border rounded-lg px-8 py-2 cursor-pointer hover:text-violet-600 hover:bg-violet-100 transition-all duration-300"
          >
            Freelance
          </Link>
        </div>
      </div>
    </>
  );
};

export default HHome;
