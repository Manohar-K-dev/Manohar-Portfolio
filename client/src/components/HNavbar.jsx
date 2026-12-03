import React from "react";
import PortfolioFreelanceBtn from "./ui/PortfolioFreelanceBtn";

const HNavbar = () => {
  return (
    <div className="xs:h-20 flex justify-between items-center">
      {/* Logo */}
      <div className="cursor-pointer">
        <img
          src="/mano-pencil-use.png"
          alt="Manohar"
          className="w-20 xs:w-24 md:w-28 pointer-events-none select-none"
        />
      </div>
      {/* Navigation */}
      {/* <HFloatNavbar /> */}
      {/* Other Buttons */}
      <PortfolioFreelanceBtn />
    </div>
  );
};

export default HNavbar;
