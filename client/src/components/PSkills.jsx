import {
  Braces,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  CodeXml,
  MoveLeft,
  MoveRight,
  Server,
  Workflow,
} from "lucide-react";
import React, { useRef } from "react";
import { SiRender } from "react-icons/si";
import {
  Aws,
  Bootstrap,
  CloudinaryIcon,
  Css3,
  Express,
  Figma,
  GitIcon,
  GithubIcon,
  GoogleCloud,
  GoogleIcon,
  Html5,
  Javascript,
  Jwt,
  JwtIcon,
  MongodbIcon,
  NextjsIcon,
  NodejsIcon,
  NpmIcon,
  PostmanIcon,
  ReactRouter,
  Socketio,
  Stripe,
  TailwindIcon,
  VercelIcon,
  VisualStudioCode,
  Vite,
  _React,
} from "@dev.icons/react";

const PSkills = () => {
  const frontendSkillsRef = useRef(null);
  const backendSkillsRef = useRef(null);
  const toolsSkillsRef = useRef(null);
  const cloudSkillsRef = useRef(null);

  const scrollSkills = (ref, direction) => {
    const container = ref.current;
    if (!container) return;

    const firstSkill = container.querySelector(".skill-card");
    if (!firstSkill) return;

    const gap = 16;

    container.scrollBy({
      left: direction * (firstSkill.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col items-center text-center gap-8 mb-16 md:mb-30">
      <div className="space-y-2 md:space-y-4">
        <h1 className="text-2xl md:text-4xl font-extrabold">
          My <span className="text-amber-400">Skills</span>
        </h1>
        <div className="flex flex-col items-center gap-1 md:gap-2">
          <p className="text-shadow-sm text-xs md:text-sm text-gray-500">
            Technologies and tools I work with
          </p>
          <div className="w-12 border-t-2 border-amber-400"></div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-8 w-full rounded-2xl bg-white/70 p-4 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
        <h1 className="text-lg md:text-xl font-extrabold">
          My Main Skills ( <span className="text-amber-400">MERN</span> )
        </h1>
        <div className="flex justify-center items-center gap-4 md:gap-20">
          <div className="space-y-2">
            <div className="flex size-14 md:size-20 shrink-0 items-center justify-center rounded-xl bg-gray-100/70">
              <MongodbIcon className="size-12 md:size-15" />
            </div>
            <div className="space-y-2">
              <h1 className="font-semibold md:font-bold text-xs md:text-sm">MongoDB</h1>
              <p className="hidden md:block text-xs text-shadow-sm text-gray-500">Database</p>
            </div>
          </div>
          <div className="hidden md:inline h-28 shrink-0 border-l border-gray-300"></div>
          <div className="space-y-2">
            <div className="flex size-14 md:size-20 shrink-0 items-center justify-center rounded-xl bg-gray-100/70">
              <Express className="size-12 md:size-15" />
            </div>
            <div className="space-y-2">
              <h1 className="font-semibold md:font-bold text-xs md:text-sm">Express.js</h1>
              <p className="hidden md:block text-xs text-shadow-sm text-gray-500">Backend</p>
            </div>
          </div>
          <div className="hidden md:inline h-28 shrink-0 border-l border-gray-300"></div>
          <div className="space-y-2">
            <div className="flex size-14 md:size-20 shrink-0 items-center justify-center rounded-xl bg-gray-100/70">
              <NodejsIcon className="size-12 md:size-15" />
            </div>
            <div className="space-y-2">
              <h1 className="font-semibold md:font-bold text-xs md:text-sm">Node.js</h1>
              <p className="hidden md:block text-xs text-shadow-sm text-gray-500">Backend</p>
            </div>
          </div>
          <div className="hidden md:inline h-28 shrink-0 border-l border-gray-300"></div>
          <div className="space-y-2">
            <div className="flex size-14 md:size-20 shrink-0 items-center justify-center rounded-xl bg-gray-100/70">
              <_React className="size-12 md:size-15" />
            </div>
            <div className="space-y-2">
              <h1 className="font-semibold md:font-bold text-xs md:text-sm">React.js</h1>
              <p className="hidden md:block text-xs text-shadow-sm text-gray-500">Frontend</p>
            </div>
          </div>
        </div>
      </div>
      {/* All Skills */}
      <div className="w-full flex flex-col items-center gap-4">
        <div className="flex gap-6 items-center md:gap-10">
          <MoveRight className="text-amber-400" />
          <h1 className="text-sm md:text-lg font-extrabold">All Skills</h1>
          <MoveLeft className="text-amber-400" />
        </div>
        <div className="block md:hidden w-full border-t border-gray-300"></div>
        <div className="space-y-4 md:space-y-0.5 w-full">
          {/* Frontend Skills */}
          <div className="flex flex-col items-center gap-8 w-full rounded-2xl md:bg-white/70 p-4 md:p-8 md:shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col md:flex-row justify-start text-start gap-6 md:gap-4 w-full">
              <div className="flex gap-4 w-[216px] shrink-0">
                <div className="flex size-10 md:size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <CodeXml className="size-5 md:size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-xs md:text-sm">Frontend</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Technologies for building UI
                  </p>
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex items-center">
                {/* Previous Button */}
                <button
                  onClick={() => scrollSkills(frontendSkillsRef, -1)}
                  className="absolute left-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronLeft className="size-5" />
                </button>

                {/* Skills Container */}
                <div
                  ref={frontendSkillsRef}
                  className="flex gap-4 items-center w-full mx-8 md:mx-12 px-1 md:px-2 overflow-hidden text-nowrap rounded-lg h-full"
                >
                  <div className="flex gap-4 text-shadow-sm">
                    {/* HTML5 */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Html5 size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">HTML5</h1>
                    </div>
                    {/* CSS3 */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Css3 size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">CSS3</h1>
                    </div>
                    {/* JavaScript */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Javascript size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">JavaScript</h1>
                    </div>
                    {/* ReactJS */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <_React size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">ReactJS</h1>
                    </div>
                    {/* NextJS */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <NextjsIcon size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">NEXTJS</h1>
                    </div>
                    {/* Tailwind CSS */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <TailwindIcon size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">Tailwind CSS</h1>
                    </div>
                    {/* Bootstrap */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Bootstrap size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">Bootstrap</h1>
                    </div>
                    {/* Context API */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Workflow className="text-teal-600" />
                      <h1 className="hidden md:block text-sm text-gray-800">Context API</h1>
                    </div>
                    {/* React Router */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <ReactRouter size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">React Router</h1>
                    </div>
                    {/* Vite */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Vite size={32} />
                      <h1 className="hidden md:block text-sm text-gray-800">Vite</h1>
                    </div>
                  </div>
                </div>
                {/* Next Button */}
                <button
                  onClick={() => scrollSkills(frontendSkillsRef, 1)}
                  className="absolute right-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="block md:hidden w-full border-t border-gray-300"></div>
          {/* Backend Skills */}
          <div className="flex flex-col items-center gap-8 w-full rounded-2xl md:bg-white/70 p-4 md:p-8 md:shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col md:flex-row justify-start text-start gap-6 md:gap-4 w-full">
              <div className="flex gap-4 w-[216px] shrink-0">
                <div className="flex size-10 md:size-12 shrink-0 items-center justify-center rounded-xl bg-green-100/70">
                  <Server className="size-5 md:size-6 text-green-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-xs md:text-sm">Backend</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Technologies for building server
                  </p>
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex items-center">
                {/* Previous Button */}
                <button
                  onClick={() => scrollSkills(backendSkillsRef, -1)}
                  className="absolute left-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronLeft className="size-5" />
                </button>

                {/* Skills Container */}
                <div
                  ref={backendSkillsRef}
                  className="flex gap-4 items-center w-full mx-8 md:mx-12 px-1 md:px-2 overflow-hidden text-nowrap rounded-lg h-full"
                >
                  <div className="flex gap-4 text-shadow-sm">
                    {/* NodeJS */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <NodejsIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">NodeJS</h1>
                    </div>
                    {/* Express.js */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Express size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Express.js</h1>
                    </div>
                    {/* MongoDB */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <MongodbIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">MongoDB</h1>
                    </div>
                    {/* Stripe */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Stripe size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Stripe</h1>
                    </div>
                    {/* Socket.IO */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Socketio size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Socket.IO</h1>
                    </div>
                    {/* JWT (Authentication) */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <JwtIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">
                        JWT (Authentication)
                      </h1>
                    </div>
                    {/* Google OAuth */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <GoogleIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Google OAuth</h1>
                    </div>
                    {/* REST APIs */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Braces className="text-violet-600" />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">REST APIs</h1>
                    </div>
                    {/* Multer */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <CloudUpload className="text-blue-600" />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Multer</h1>
                    </div>
                  </div>
                </div>
                {/* Next Button */}
                <button
                  onClick={() => scrollSkills(backendSkillsRef, 1)}
                  className="absolute right-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="block md:hidden w-full border-t border-gray-300"></div>
          {/* Tools & Technologies */}
          <div className="flex flex-col items-center gap-8 w-full rounded-2xl md:bg-white/70 p-4 md:p-8 md:shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col md:flex-row justify-start text-start gap-6 md:gap-4 w-full">
              <div className="flex gap-4 w-[216px] shrink-0">
                <div className="flex size-10 md:size-12 shrink-0 items-center justify-center rounded-xl bg-green-100/70">
                  <Server className="size-5 md:size-6 text-green-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-xs md:text-sm">Tools & Technologies</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Tools that boost development
                  </p>
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex items-center">
                {/* Previous Button */}
                <button
                  onClick={() => scrollSkills(toolsSkillsRef, -1)}
                  className="absolute left-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronLeft className="size-5" />
                </button>

                {/* Skills Container */}
                <div
                  ref={toolsSkillsRef}
                  className="flex gap-4 items-center w-full mx-8 md:mx-12 px-1 md:px-2 overflow-hidden text-nowrap rounded-lg h-full"
                >
                  <div className="flex gap-4 text-shadow-sm">
                    {/* Git */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <GitIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Git</h1>
                    </div>
                    {/* GitHub */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <GithubIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">GitHub</h1>
                    </div>
                    {/* Postman */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <PostmanIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Postman</h1>
                    </div>
                    {/* npm */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <NpmIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">npm</h1>
                    </div>
                    {/* VS Code */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <VisualStudioCode size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">VS Code</h1>
                    </div>
                    {/* Figma */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Figma size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Figma</h1>
                    </div>
                  </div>
                </div>
                {/* Next Button */}
                <button
                  onClick={() => scrollSkills(toolsSkillsRef, 1)}
                  className="absolute right-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="block md:hidden w-full border-t border-gray-300"></div>
          {/* Cloud & Others */}
          <div className="flex flex-col items-center gap-8 w-full rounded-2xl md:bg-white/70 p-4 md:p-8 md:shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col md:flex-rowjustify-start text-start gap-6 md:gap-4 w-full">
              <div className="flex gap-4 w-[216px] shrink-0">
                <div className="flex size-10 md:size-12 shrink-0 items-center justify-center rounded-xl bg-green-100/70">
                  <Server className="size-5 md:size-6 text-green-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-xs md:text-sm">Cloud & Others</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Cloud, Deployment & Others
                  </p>
                </div>
              </div>
              <div className="relative flex-1 min-w-0 flex items-center">
                {/* Previous Button */}
                <button
                  onClick={() => scrollSkills(cloudSkillsRef, -1)}
                  className="absolute left-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronLeft className="size-5" />
                </button>

                {/* Skills Container */}
                <div
                  ref={cloudSkillsRef}
                  className="flex gap-4 items-center w-full mx-8 md:mx-12 px-1 md:px-2 overflow-hidden text-nowrap rounded-lg h-full"
                >
                  <div className="flex gap-4 text-shadow-sm">
                    {/* AWS */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <Aws size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">AWS</h1>
                    </div>
                    {/* Google Cloud */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <GoogleCloud size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Google Cloud</h1>
                    </div>
                    {/* SEO */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <ChartNoAxesCombined className="text-green-600" />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">SEO</h1>
                    </div>
                    {/* Cloudinary */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <CloudinaryIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Cloudinary</h1>
                    </div>
                    {/* Vercel */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <VercelIcon size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Vercel</h1>
                    </div>
                    {/* Render */}
                    <div className="skill-card shrink-0 cursor-default flex gap-4 items-center rounded-lg bg-white p-2 md:hover:scale-105 transition shadow-sm">
                      <SiRender size={32} />
                      <h1 className="hidden md:block text-xs md:text-sm text-gray-800">Render</h1>
                    </div>
                  </div>
                </div>
                {/* Next Button */}
                <button
                  onClick={() => scrollSkills(cloudSkillsRef, 1)}
                  className="absolute right-0 z-10 cursor-pointer flex items-center justify-center rounded-full bg-gray-200 p-1 md:hover:scale-110 transition"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="block md:hidden w-full border-t border-gray-300"></div>
        </div>
      </div>
    </div>
  );
};

export default PSkills;
