import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./Routes/App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeRouting from "./Components/MainContent/HomeRouting.jsx";
import ContactRoutes from "./Components/Ccontact/ContactRoutes.jsx";
import WorkRoutes from "./Components/OurWork/WorkRoutes.jsx";
import App2 from "./Routes/App2.jsx";
import DdRoutes from "./Components/DD Insights/DdRoutes.jsx";
import PodcastRoutes from "./Components/DD Insights/Podcasts/PodcastRoutes.jsx";
import CustomerStrategyRoutes from "./Components/WhatWeDo/CustomerStrategy/CustomerStrategyRoutes.jsx";
import AdvertisingRoutes from "./Components/WhatWeDo/Advertising/AdvertisingRoutes.jsx";
import MarketingRoutes from "./Components/WhatWeDo/Marketing.jsx/MarketingRoutes.jsx";
import DigitalRoutes from "./Components/WhatWeDo/DigitalCommerce/DigitalRoutes.jsx";
import SalesRoutes from "./Components/WhatWeDo/Sales/SalesRoutes.jsx";
import ServiceRoutes from "./Components/WhatWeDo/Service/ServiceRoutes.jsx";
import DigitalProductRoutes from "./Components/WhatWeDo/DigitalProduct/DigitalProductRoutes.jsx";
import AbouRoutes from "./Components/WhoWeAre/About/AbouRoutes.jsx";
import CareerRoutes from "./Components/WhoWeAre/Career/CareerRoutes.jsx";
import EventsRoutes from "./Components/WhoWeAre/Events/EventsRoutes.jsx";
import NewsRoutes from "./Components/WhoWeAre/News/NewsRoutes.jsx";
import AcceleratorsRoutes from "./Components/More/Accelerators/AcceleratorsRoutes.jsx";
import AllienceRoutes from "./Components/More/Alliences/AllienceRoutes.jsx";
import IndustriesRoutes from "./Components/More/Industries/IndustriesRoutes.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <HomeRouting /> },
      {
        path: "/customerstrategy",
        element: <CustomerStrategyRoutes></CustomerStrategyRoutes>,
      },
      {
        path: "/advertising",
        element: <AdvertisingRoutes></AdvertisingRoutes>,
      },
      { path: "/marketing", element: <MarketingRoutes></MarketingRoutes> },
      { path: "/digital", element: <DigitalRoutes></DigitalRoutes> },
      { path: "/sales", element: <SalesRoutes></SalesRoutes> },
      { path: "/service", element: <ServiceRoutes></ServiceRoutes> },
      {
        path: "/digitalProduct",
        element: <DigitalProductRoutes></DigitalProductRoutes>,
      },
      {
        path: "/aboutus",
        element: <AbouRoutes></AbouRoutes>,
      },
      {
        path: "/career",
        element: <CareerRoutes></CareerRoutes>,
      },
      {
        path: "events",
        element: <EventsRoutes></EventsRoutes>,
      },
      {
        path: "news",
        element: <NewsRoutes></NewsRoutes>,
      },
      {
        path: "accelerator",
        element: <AcceleratorsRoutes></AcceleratorsRoutes>,
      },
      {
        path: "alliance",
        element: <AllienceRoutes></AllienceRoutes>,
      },
      {
        path: "industries",
        element: <IndustriesRoutes></IndustriesRoutes>,
      },
    ],
  },
  {
    path: "/",
    element: <App2 />,
    children: [
      { path: "/ourwork", element: <WorkRoutes /> },
      { path: "/Perspective", element: <DdRoutes /> },
      { path: "/podcast", element: <PodcastRoutes /> },
    ],
  },
  { path: "/contact", element: <ContactRoutes /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
