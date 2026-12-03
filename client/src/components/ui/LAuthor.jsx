import React from "react";

const LAuthor = () => {
  return (
    <div className="text-[0.6rem] sm:text-xs fixed bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2">
      <span className="text-gray-700">
        Designed & Developed by{" "}
        <a
          href="https://www.linkedin.com/in/manohar--k"
          target="_blank"
          className="text-amber-400 cursor-pointer"
          title="மனோகர்"
        >
          Manohar
        </a>
      </span>
    </div>
  );
};

export default LAuthor;
