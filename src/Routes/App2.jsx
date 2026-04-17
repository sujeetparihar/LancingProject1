import React from "react";
import MainHeader from "./MainHeader";
import MainFooter from "../Footer/MainFooter";
import { Outlet } from "react-router";
const App2 = () => {
  return (
    <div>
      <MainHeader></MainHeader>
      <Outlet></Outlet>
      <MainFooter></MainFooter>
    </div>
  );
};

export default App2;
