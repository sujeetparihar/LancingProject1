import React from "react";
import Navbar from "../Components/Headers/Navbar";
import Topnavbar from "../Components/Headers/Topnavbar";

const MainHeader = () => {
  return (
    <div>
      <div className="bg-black text-black">
        <Topnavbar></Topnavbar>
      </div>
      <div className="bg-black">
        <Navbar></Navbar>
      </div>
    </div>
  );
};

export default MainHeader;
