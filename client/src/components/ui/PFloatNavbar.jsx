import React from "react";
// icons
import {
  Boxes,
  CodeXml,
  FileDown,
  House,
  Mail,
  GraduationCap,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const PFloatNavbar = () => {
  const location = useLocation();

  const items = [
    { href: "/portfolio", label: "Home", Icon: House },
    // { href: "/portfolio/about", label: "About", Icon: FileDown },
    // { href: "/portfolio/skills", label: "Skills", Icon: CodeXml },
    // { href: "/portfolio/projects", label: "Projects", Icon: Boxes },
    // { href: "/portfolio/experience", label: "Experience", Icon: GraduationCap },
    // { href: "/portfolio/contact", label: "Contact", Icon: Mail },
    { href: "/portfolio#about", label: "About", Icon: FileDown },
    { href: "/portfolio#skills", label: "Skills", Icon: CodeXml },
    { href: "/portfolio#projects", label: "Projects", Icon: Boxes },
    { href: "/portfolio#experience", label: "Experience", Icon: GraduationCap },
    { href: "/portfolio#contact", label: "Contact", Icon: Mail },
  ];

  return (
    <>
      <style>
        {`@keyframes floatY {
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

      {/* Tab & Laptop View */}
      <nav
        className="hidden md:flex justify-center gap-4 px-5 md:px-8 py-5 fixed left-1/2 z-50 border-dashed border-gray-300/50 border-2 rounded-full shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] text-gray-700 backdrop-blur-md bg-white/50"
        style={{
          animation: "floatY 5s ease-in-out infinite",
        }}
      >
        {items.map((item) => (
          <Link
            to={item.href}
            key={item.label}
            className={`group flex items-center gap-2 px-1.5 md:px-3 py-1 rounded-full md:hover:bg-gray-100/50 ${location.pathname === item.href ? "text-amber-400" : ""}`}
          >
            <item.Icon className="size-4 transition-transform duration-300 md:group-hover:scale-110" />
            <span className="overflow-hidden whitespace-nowrap max-w-0 opacity-0 -translate-x-1.5 transition-all duration-500 md:group-hover:max-w-[120px] md:group-hover:opacity-100 md:group-hover:translate-x-0 text-sm">
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Mobile View */}
      <nav
        className="flex md:hidden justify-center gap-2 p-4 fixed bottom-0 z-1000 border-dashed border-gray-300/50 border-2 rounded-full shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] text-gray-700 backdrop-blur-md bg-white/50"
      >
        {items.map((item) => (
          <Link
            to={item.href}
            key={item.label}
            className={`group flex items-center gap-2 px-1.5 md:px-3 py-1 rounded-full md:hover:bg-gray-100/50 ${location.pathname === item.href ? "text-amber-400" : ""}`}
          >
            <item.Icon className="size-4 transition-transform duration-300 md:group-hover:scale-110" />
            <span className="overflow-hidden whitespace-nowrap max-w-0 opacity-0 -translate-x-1.5 transition-all duration-500 md:group-hover:max-w-[120px] md:group-hover:opacity-100 md:group-hover:translate-x-0 text-sm">
              {item.label}
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
};

export default PFloatNavbar;
