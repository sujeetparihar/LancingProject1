import { Outlet } from "react-router";
import HeaderRoutes from "../Components/Headers/HeaderRoutes";
import MainFooter from "../Footer/MainFooter";
import MainHeader from "./MainHeader";

function App() {

  


  return (
    <>
      <div>
        <HeaderRoutes></HeaderRoutes>
        <Outlet></Outlet>
        <MainFooter></MainFooter>
      </div>
    </>
  );
}

export default App;
