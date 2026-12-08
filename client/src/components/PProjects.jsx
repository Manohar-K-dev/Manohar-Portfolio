import React from "react";
import { _React, Express, MongodbIcon, NodejsIcon } from "@dev.icons/react";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";

const PProjects = () => {
  return (
    <div className="flex flex-col items-center text-center gap-8 mb-30">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold">
          My <span className="text-amber-400">Projects</span>
        </h1>
        <div className="flex flex-col items-center gap-2">
          <p className="text-shadow-sm text-sm text-gray-500">
            A selection of my recent work. Each project is build with passion
            and focus
          </p>
          <div className="w-12 border-t-2 border-amber-400"></div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-8 w-full">
        <div className="relative w-full flex justify-center">
          <div className="flex text-sm gap-10 items-center text-shadow-sm justify-center w-fit rounded-full px-3 py-2 bg-white">
            <h1 className="hover:text-black text-amber-400 bg-amber-50 px-4 py-2 rounded-full cursor-pointer">
              All
            </h1>
            <h1 className="hover:bg-amber-50 px-4 py-2 rounded-full cursor-pointer">
              Full-Stack
            </h1>
            <h1 className="hover:bg-amber-50 px-4 py-2 rounded-full cursor-pointer">
              Backend
            </h1>
            <h1 className="hover:bg-amber-50 px-4 py-2 rounded-full cursor-pointer">
              Frontend
            </h1>
          </div>
          <a
            href="/portfolio/projects"
            className="absolute right-0 bottom-0 z-10 text-violet-800 px-4 py-2 rounded-full cursor-pointer flex gap-2 items-center md:hover:underline text-sm"
          >
            <p>View All</p>
            <ExternalLink size={12} />
          </a>
        </div>
        <div className="grid grid-cols-3 w-full gap-4">
          {/* LUXE E-Commerce */}
          <div className="space-y-4 shadow-sm rounded-lg p-4 bg-white cursor-pointer">
            <div>
              <img
                src="/LUXE.png"
                alt="E-Commerce LUXE"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-4">
              <div className="space-y-4">
                <div className="flex flex-col items-start text-start gap-2">
                  <p className="text-xs text-shadow-sm text-violet-600 bg-violet-50 px-2 py-1 rounded-lg">
                    Full-Stack
                  </p>
                  <h1 className="font-extrabold text-sm">
                    E-Commerce Website - LUXE
                  </h1>
                  <p className="text-gray-600 text-shadow-sm text-xs">
                    A Full-Stack E-Commerce Website built with React, Node.js.
                    It offers a seamless shopping experience
                  </p>
                </div>
                <div className="flex gap-2 text-shadow-sm w-full">
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <_React size={14} />
                    React
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <NodejsIcon size={14} />
                    Node.js
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <MongodbIcon size={14} />
                    MongoDB
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <Express size={14} />
                    Express
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-gray-300"></div>
              <div className="flex gap-8 text-xs text-shadow-sm text-gray-600">
                <a
                  href="https://luxe-main.onrender.com"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>Live Demo</p>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Manohar-K-dev/luxe-ecommerce"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>GitHub</p>
                  <SiGithub />
                </a>
              </div>
            </div>
          </div>
          {/* Chat Com */}
          <div className="space-y-4 shadow-sm rounded-lg p-4 bg-white cursor-pointer">
            <div>
              <img src="/Chat-Com.png" alt="Chat Com" className="rounded-xl" />
            </div>
            <div className="space-y-4">
              <div className="space-y-4">
                <div className="flex flex-col items-start text-start gap-2">
                  <p className="text-xs text-shadow-sm text-violet-600 bg-violet-50 px-2 py-1 rounded-lg">
                    Full-Stack
                  </p>
                  <h1 className="font-extrabold text-sm">
                    Chat Website - Chat Com
                  </h1>
                  <p className="text-gray-600 text-shadow-sm text-xs">
                    A Full-Stack E-Commerce Website built with React, Node.js.
                    It offers a seamless shopping experience
                  </p>
                </div>
                <div className="flex gap-2 text-shadow-sm w-full">
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <_React size={14} />
                    React
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <NodejsIcon size={14} />
                    Node.js
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <MongodbIcon size={14} />
                    MongoDB
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <Express size={14} />
                    Express
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-gray-300"></div>
              <div className="flex gap-8 text-xs text-shadow-sm text-gray-600">
                <a
                  href="https://chat-com-xi.vercel.app"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>Live Demo</p>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Manohar-K-dev/chat-com"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>GitHub</p>
                  <SiGithub />
                </a>
              </div>
            </div>
          </div>
          {/* ResumeFlow */}
          <div className="space-y-4 shadow-sm rounded-lg p-4 bg-white cursor-pointer">
            <div>
              <img
                src="/ResumeFlow.png"
                alt="ResumeFlow"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-4">
              <div className="space-y-4">
                <div className="flex flex-col items-start text-start gap-2">
                  <p className="text-xs text-shadow-sm text-violet-600 bg-violet-50 px-2 py-1 rounded-lg">
                    Full-Stack
                  </p>
                  <h1 className="font-extrabold text-sm">
                    AI Powered Resume Builder - ResumeFlow
                  </h1>
                  <p className="text-gray-600 text-shadow-sm text-xs">
                    A Full-Stack E-Commerce Website built with React, Node.js.
                    It offers a seamless shopping experience
                  </p>
                </div>
                <div className="flex gap-2 text-shadow-sm w-full">
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <_React size={14} />
                    React
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <NodejsIcon size={14} />
                    Node.js
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <MongodbIcon size={14} />
                    MongoDB
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <Express size={14} />
                    Express
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-gray-300"></div>
              <div className="flex gap-8 text-xs text-shadow-sm text-gray-600">
                <a
                  href="https://resumeflow-ai.onrender.com"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>Live Demo</p>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Manohar-K-dev/ResumeFlow"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>GitHub</p>
                  <SiGithub />
                </a>
              </div>
            </div>
          </div>
          {/* Vaanilai */}
          <div className="space-y-4 shadow-sm rounded-lg p-4 bg-white cursor-pointer">
            <div>
              <img src="/Vaanilai.png" alt="Vaanilai" className="rounded-xl" />
            </div>
            <div className="space-y-4">
              <div className="space-y-4">
                <div className="flex flex-col items-start text-start gap-2">
                  <p className="text-xs text-shadow-sm text-violet-600 bg-violet-50 px-2 py-1 rounded-lg">
                    Full-Stack
                  </p>
                  <h1 className="font-extrabold text-sm">
                    Weather Website - Vaanilai
                  </h1>
                  <p className="text-gray-600 text-shadow-sm text-xs">
                    A Full-Stack E-Commerce Website built with React, Node.js.
                    It offers a seamless shopping experience
                  </p>
                </div>
                <div className="flex gap-2 text-shadow-sm w-full">
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <_React size={14} />
                    React
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <NodejsIcon size={14} />
                    Node.js
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <MongodbIcon size={14} />
                    MongoDB
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <Express size={14} />
                    Express
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-gray-300"></div>
              <div className="flex gap-8 text-xs text-shadow-sm text-gray-600">
                <a
                  href="https://vaanilai-v1.netlify.app"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>Live Demo</p>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Manohar-K-dev/Vaanilai"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>GitHub</p>
                  <SiGithub />
                </a>
              </div>
            </div>
          </div>
          {/* PixelQR */}
          <div className="space-y-4 shadow-sm rounded-lg p-4 bg-white cursor-pointer">
            <div>
              <img src="/PixelQR.png" alt="PixelQR" className="rounded-xl" />
            </div>
            <div className="space-y-4">
              <div className="space-y-4">
                <div className="flex flex-col items-start text-start gap-2">
                  <p className="text-xs text-shadow-sm text-violet-600 bg-violet-50 px-2 py-1 rounded-lg">
                    Full-Stack
                  </p>
                  <h1 className="font-extrabold text-sm">
                    QR Code Generator - PixelQR
                  </h1>
                  <p className="text-gray-600 text-shadow-sm text-xs">
                    A Full-Stack E-Commerce Website built with React, Node.js.
                    It offers a seamless shopping experience
                  </p>
                </div>
                <div className="flex gap-2 text-shadow-sm w-full">
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <_React size={14} />
                    React
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <NodejsIcon size={14} />
                    Node.js
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <MongodbIcon size={14} />
                    MongoDB
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <Express size={14} />
                    Express
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-gray-300"></div>
              <div className="flex gap-8 text-xs text-shadow-sm text-gray-600">
                <a
                  href="https://pixelqr.onrender.com"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>Live Demo</p>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Manohar-K-dev/pixelqr-qr-generator"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>GitHub</p>
                  <SiGithub />
                </a>
              </div>
            </div>
          </div>
          {/* GymFluencer */}
          <div className="space-y-4 shadow-sm rounded-lg p-4 bg-white cursor-pointer">
            <div>
              <img
                src="/GymFluencer.png"
                alt="GymFluencer"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-4">
              <div className="space-y-4">
                <div className="flex flex-col items-start text-start gap-2">
                  <p className="text-xs text-shadow-sm text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                    Frontend
                  </p>
                  <h1 className="font-extrabold text-sm">
                    Gym Website - GymFluencer
                  </h1>
                  <p className="text-gray-600 text-shadow-sm text-xs">
                    A Full-Stack E-Commerce Website built with React, Node.js.
                    It offers a seamless shopping experience
                  </p>
                </div>
                <div className="flex gap-2 text-shadow-sm w-full">
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <_React size={14} />
                    React
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <NodejsIcon size={14} />
                    Node.js
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <MongodbIcon size={14} />
                    MongoDB
                  </div>
                  <div className="flex gap-1 text-xs rounded-lg p-2 bg-white shadow-sm">
                    <Express size={14} />
                    Express
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-gray-300"></div>
              <div className="flex gap-8 text-xs text-shadow-sm text-gray-600">
                <a
                  href="https://gymfluencer-swart.vercel.app"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>Live Demo</p>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://github.com/Manohar-K-dev/GymFluencer"
                  target="_blank"
                  className="flex gap-2 md:hover:text-black cursor-pointer"
                >
                  <p>GitHub</p>
                  <SiGithub />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PProjects;
