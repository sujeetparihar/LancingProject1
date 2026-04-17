import React from "react";
import Insights from "../CustomerStrategy/Insights";
import HelpData from "../CustomerStrategy/HelpData";
import OpenButton2 from "../../MainContent/OpenButton2";
import Banner from "../CustomerStrategy/Banner";
import InfoBanner from "../CustomerStrategy/InfoBanner";
import HistoryBanner from "../CustomerStrategy/HistoryBanner";
import JustText from "../CustomerStrategy/JustText";
import InvationBanner from "../CustomerStrategy/InvationBanner";
// import HeadingHere from "./HeadingHere";
import AdvertisingCard from "../CustomerStrategy/AdvertisingCard";
import FeaturedAcc from "../CustomerStrategy/FeaturesAcc";
import ImageOfferingSection from "../../MainContent/ImageOfferingSection";
import InsightsSection from "../../MainContent/InsightsSection";
import WorkHeading from "../../WhatWeDo/Advertising/WorkHeading";
import FeatureAdd from "../Advertising/FeatureAdd";
import ImageTray from "../Advertising/ImageTray";
import CustomerMsg from "./CustomerMsg";

const SalesRoutes = () => {
  return (
    <div>
      <CustomerMsg></CustomerMsg>
      <Banner />
      <HelpData />
      <InvationBanner />
      <WorkHeading></WorkHeading>
      <ImageOfferingSection />
      <OpenButton2 />
      <Banner />
      <FeatureAdd></FeatureAdd>
      <OpenButton2 />
      <ImageTray></ImageTray>
    </div>
  );
};

export default SalesRoutes;
