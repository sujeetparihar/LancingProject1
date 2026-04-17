import React from "react";
import Heading from "../About/Heading";
import OpenButton2 from "../../MainContent/OpenButton2";
import WorkHeading from "../../WhatWeDo/Advertising/WorkHeading";
import OfficeShowcase from "../About/OfficeShowcase";
import HelpData from "../../WhatWeDo/CustomerStrategy/HelpData";
import Banner from "../../WhatWeDo/CustomerStrategy/Banner";
import InsightsSection from "../../MainContent/InsightsSection";
import FeatureAdd from "../../WhatWeDo/Advertising/FeatureAdd";
import ImageTray from "../../WhatWeDo/Advertising/ImageTray";
import InvationBanner from "../../WhatWeDo/CustomerStrategy/InvationBanner";
import ImageOfferingSection from "../../MainContent/ImageOfferingSection";

const CareerRoutes = () => {
  return (
    <div>
      <Heading></Heading>
      <OpenButton2 />
      <OfficeShowcase></OfficeShowcase>
      <WorkHeading></WorkHeading>
      <ImageOfferingSection></ImageOfferingSection>
      <InvationBanner />
      
    </div>
  );
};

export default CareerRoutes;
