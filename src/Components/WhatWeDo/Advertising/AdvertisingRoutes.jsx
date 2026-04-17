import React from "react";
import HelpData from "../CustomerStrategy/HelpData";
import OpenButton2 from "../../MainContent/OpenButton2";
import Banner from "../CustomerStrategy/Banner";
import InvationBanner from "../CustomerStrategy/InvationBanner";
// import HeadingHere from "./HeadingHere";
import ImageOfferingSection from "../../MainContent/ImageOfferingSection";
import CommerceSection from "./CommerceSection";
import WorkHeading from "./WorkHeading";
import FeaturedAcc from "../CustomerStrategy/FeaturesAcc";
import FeatureAdd from "./FeatureAdd";
import ImageTray from "./ImageTray";
ImageTray;
FeatureAdd;

const AdvertisingRoutes = () => {
  return (
    <div>
      <CommerceSection></CommerceSection>
      <Banner />
      <HelpData />
      <InvationBanner />
      <WorkHeading></WorkHeading>
      <ImageOfferingSection></ImageOfferingSection>
      <OpenButton2 />
      <Banner />
      <FeatureAdd></FeatureAdd>
      <OpenButton2 />
      <ImageTray></ImageTray>
      
    </div>
  );
};

export default AdvertisingRoutes;
