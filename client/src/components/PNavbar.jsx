import React from "react";
import PortfolioFreelanceBtn from "./ui/PortfolioFreelanceBtn";
import PFloatNavbar from "./ui/PFloatNavbar";

const PNavbar = () => {
  return (
    <div className="xs:h-20 flex justify-between items-center">
      {/* Logo */}
      <div className="cursor-pointer">
        <img
          src="/mano-pencil-use.png"
          alt="Manohar"
          className="w-20 xs:w-24 md:w-28"
        />
      </div>
      {/* Navigation */}
      <PFloatNavbar />
      {/* Other Buttons */}
      <PortfolioFreelanceBtn />
    </div>
  );
};

export default PNavbar;
