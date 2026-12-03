import React from "react";

const PCount = () => {
  return (
    <div className="flex gap-8 mt-16">
      <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-4">
        <h3 className="text-amber-400 font-bold text-2xl">05+</h3>
        <p className="text-sm text-gray-400">Projects Completed</p>
      </div>
      <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-4">
        <h3 className="text-amber-400 font-bold text-2xl">10+</h3>
        <p className="text-sm text-gray-400">Technologies</p>
      </div>
      <div className="flex flex-col items-center gap-1 border-r border-gray-400 pr-4">
        <h3 className="text-amber-400 font-bold text-2xl">100+</h3>
        <p className="text-sm text-gray-400">Hours Of Code</p>
      </div>
      <div className="flex flex-col items-center gap-1">
        <h3 className="text-amber-400 font-bold text-2xl">Always</h3>
        <p className="text-sm text-gray-400">Learning</p>
      </div>
    </div>
  );
};

export default PCount;
