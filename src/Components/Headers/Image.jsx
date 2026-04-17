import React from "react";
import Topnavbar from "./Topnavbar";
import Navbar from "./Navbar";
import Data from "./Data";

const Image = () => {
  return (
    <div className="relative min-h-screen h-full w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/main-bg.webp"
          alt="Example"
          className="w-full h-full object-cover object-center brightness-50 sm:brightness-60 md:brightness-75"
        />
      </div>
    </div>
  );
};

export default Image;
