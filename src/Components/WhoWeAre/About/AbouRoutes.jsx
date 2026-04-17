import React from "react";
import Heading from "./Heading";
import OpenButton2 from "../../MainContent/OpenButton2";
import WorkHeading from "../../WhatWeDo/Advertising/WorkHeading";
import OfficeShowcase from "./OfficeShowcase";
import HelpData from "../../WhatWeDo/CustomerStrategy/HelpData";
import Banner from "../../WhatWeDo/CustomerStrategy/Banner";
import InsightsSection from "../../MainContent/InsightsSection";
import FeatureAdd from "../../WhatWeDo/Advertising/FeatureAdd";
import ImageTray from "../../WhatWeDo/Advertising/ImageTray";
import InvationBanner from "../../WhatWeDo/CustomerStrategy/InvationBanner";

const AbouRoutes = () => {
  return (
    <div>
      <Heading></Heading>
      <OpenButton2 />
      <WorkHeading></WorkHeading>
      <OfficeShowcase></OfficeShowcase>
      <OpenButton2 />
      <HelpData />
      <Banner />
      <OpenButton2 />
      <HelpData />
      <WorkHeading></WorkHeading>
      <ImageTray></ImageTray>
      <InvationBanner />
    </div>
  );
};

export default AbouRoutes;
