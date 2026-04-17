import React from "react";
import Insights from "./Insights";
import HelpData from "./HelpData";
import OpenButton2 from "../../MainContent/OpenButton2"
import Banner from "./Banner";
import InfoBanner from "./InfoBanner";
import HistoryBanner from "./HistoryBanner";
import JustText from "./JustText";
import InvationBanner from "./InvationBanner";
// import HeadingHere from "./HeadingHere";
import AdvertisingCard from "./AdvertisingCard";
import FeaturedAcc from "./FeaturesAcc";
import ImageOfferingSection from "../../MainContent/ImageOfferingSection";
import InsightsSection from "../../MainContent/InsightsSection";

const CustomerStrategyRoutes = () => {
  return (
    <div>
      <Insights />
      <HelpData />
      <OpenButton2 />
      <Banner />
      <InfoBanner />
      <HistoryBanner />
      <JustText />
      <InvationBanner />
      {/* <HeadingHere /> */}
      <AdvertisingCard />
      <Banner />
      <FeaturedAcc />
      <ImageOfferingSection />
      <OpenButton2 />
      <InsightsSection />
    </div>
  );
};

export default CustomerStrategyRoutes;
