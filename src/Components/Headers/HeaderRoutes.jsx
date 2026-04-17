import React from "react";
import Topnavbar from "./Topnavbar";
import Navbar from "./Navbar";
import Data from "./Data";
import Image from "./image";

const HeaderRoutes = () => {
  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image fixed to top-0 */}
      <div className="absolute top-0 left-0 w-full -z-10">
        <Image />
      </div>

      {/* Sticky Topnavbar + Navbar */}
      <div>
        <Topnavbar />
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Data />
      </div>
    </div>
  );
};

export default HeaderRoutes;
