import React from "react";
import PNavbar from "../components/PNavbar";
import PHome from "../components/PHome";
import PAbout from "../components/PAbout";
import ScrollDownUI from "../components/ui/ScrollDownUI";
import PSkills from "../components/PSkills";
import PProjects from "../components/PProjects";
import PContact from "../components/PContact";
import PFooter from "../components/PFooter";

const Portfolio = () => {
  return (
    <div>
      <div className="mt-4 mx-3 xs:mx-6 lg:mx-16 font-display">
        <PNavbar />
        <PHome />
        <PAbout />
        <PSkills />
        <PProjects />
        <PContact />
        {/* <ScrollDownUI /> */}
      </div>
      <PFooter />
    </div>
  );
};

export default Portfolio;
