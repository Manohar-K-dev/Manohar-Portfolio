import {
  BookOpen,
  BriefcaseBusiness,
  CodeXml,
  Coffee,
  Download,
  Lightbulb,
  Mail,
  MapPin,
  Rocket,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import PCertificate from "./ui/PCertificate";

const PAbout = () => {
  return (
    <div className="flex flex-col items-center gap-12 mb-30">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold">
          About <span className="text-amber-400">me</span>
        </h1>
        <div className="flex flex-col items-center gap-2">
          <p className="text-shadow-sm text-sm text-gray-500">
            Get to know me better!
          </p>
          <div className="w-12 border-t-2 border-amber-400"></div>
        </div>
      </div>
      <div className="flex items-stretch justify-center gap-8 w-full max-w-[1380px] mx-auto">
        <div className="flex flex-col justify-evenly gap-6 w-1/2 bg-white/70 p-8 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-extrabold text-lg">Who am I?</h2>
              <div className="w-8 border-t-2 border-amber-400"></div>
            </div>
            <p className="w-full text-shadow-sm text-gray-800">
              I’m a passionate Full-Stack Developer with a strong interest in
              building modern and user-friendly web applications. As a fresher,
              I focus on learning new technologies, improving my problem-solving
              skills, and creating real-world projects. I enjoy turning ideas
              into clean, efficient, and functional digital experiences.
            </p>
          </div>
          <div className="w-full border-t border-gray-300"></div>
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-extrabold text-lg">What I do?</h2>
              <div className="w-8 border-t-2 border-amber-400"></div>
            </div>
            <div className="flex gap-4">
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <CodeXml className="size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-[15px]">Build</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Scalable Web Applications
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <Rocket className="size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-[15px]">Optimize</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Performance & User Experience
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <Lightbulb className="size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-[15px]">Solve</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Real-World Problems
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <BookOpen className="size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-[15px]">Learn</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    New Technologies Everyday
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full border-t border-gray-300"></div>
          <div className="space-y-8">
            <div className="flex items-center gap-7">
              <div className="flex gap-4 w-full">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <BriefcaseBusiness className="size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-[15px]">Experience</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Fresher
                  </p>
                </div>
              </div>
              <div className="h-10 shrink-0 border-l border-gray-300"></div>
              <div className="flex gap-4 w-full">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                  <MapPin className="size-6 text-amber-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-bold text-[15px]">Location</h2>
                  <p className="text-xs text-shadow-sm text-gray-500">
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-8">
              <a
                href="/Manohar_Resume.pdf"
                download
                className="border border-gray-600 rounded-lg px-4 py-2 text-sm flex items-center gap-2 cursor-pointer md:hover:text-white md:hover:bg-amber-400 transition-all duration-300 ease-out md:hover:scale-105"
              >
                <Download size={16} />
                Resume
              </a>
              <Link
                to="#contact"
                className="border border-gray-600 rounded-lg px-4 py-2 text-sm flex items-center gap-2 cursor-pointer md:hover:text-white md:hover:bg-amber-400 transition-all duration-300 ease-out md:hover:scale-105"
              >
                <Mail size={16} />
                Contact
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 w-1/2">
          <PCertificate />
          <div className="flex items-center justify-around gap-4 w-full rounded-2xl bg-white/70 p-6 shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                <CodeXml className="size-6 text-amber-400" />
              </div>
              <div className="space-y-2">
                <h2 className="font-bold text-[15px]">05+</h2>
                <p className="text-sm text-shadow-sm text-gray-500">Projects</p>
              </div>
            </div>
            <div className="h-20 shrink-0 border-l border-gray-300"></div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                <BookOpen className="size-6 text-amber-400" />
              </div>
              <div className="space-y-2">
                <h2 className="font-bold text-[15px]">10+</h2>
                <p className="text-sm text-shadow-sm text-gray-500">
                  Technologies
                </p>
              </div>
            </div>
            <div className="h-20 shrink-0 border-l border-gray-300"></div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                <Coffee className="size-6 text-amber-400" />
              </div>
              <div className="space-y-2">
                <h2 className="font-bold text-[15px]">100+</h2>
                <p className="text-sm text-shadow-sm text-gray-500">
                  Hours of Code
                </p>
              </div>
            </div>
            <div className="h-20 shrink-0 border-l border-gray-300"></div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                <Rocket className="size-6 text-amber-400" />
              </div>
              <div className="space-y-2">
                <h2 className="font-bold text-[15px]">Always</h2>
                <p className="text-sm text-shadow-sm text-gray-500">Learning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PAbout;
