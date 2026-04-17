import React from "react";
import OfferingSection from "./OfferingSection";
import ImageOfferingSection from "./ImageOfferingSection";
import InspirationTitle from "./InspirationTitle";
import InsightsTextBlock from "./InsightsTextBlock";
import InsightsSection from "./InsightsSection";
import InspirationTitleSec from "./InpirationalTitleSec";
import OfferingSectionSec from "./OfferingSectionSec";
// import HelpTitleSection from "./helpTitleSection";
// import OfferingSectionTh from './OfferingSectionTh'
import Values from "./Values";
import AlliancesSubtitle from "./AlliancesSubtitle";
import ClientMarquee from "./ClientMarquee";
import SubtitleImpact from "./SubtitleImpact";
import InsightsSectionSec from "../../../public/InsightSectionSec";
import Profile from "./Profile";
import MetaInfo from "./MetaInfo";
import OpenPositionsButton from "../../Components/MainContent/OpenPositionsButton";
import Values2 from "./Values2";
import SubtitleLocation from "./SubtitleLocation";
import LocationCard from "./LocationCard";
import OpenButton2 from "./OpenButton2";
import HeadingOne from "./HeadingOne";

const HomeRouting = () => {
  return (
    <div className="m-0 p-0 overflow-auto">
      <HeadingOne></HeadingOne>
      <OfferingSection></OfferingSection>
      <ImageOfferingSection></ImageOfferingSection>
      <InspirationTitle></InspirationTitle>
      <InsightsTextBlock></InsightsTextBlock>
      <InsightsSection></InsightsSection>
      <InspirationTitleSec></InspirationTitleSec>
      <OfferingSectionSec></OfferingSectionSec>
      <Values></Values>
      <AlliancesSubtitle></AlliancesSubtitle>
      <ClientMarquee></ClientMarquee>
      <SubtitleImpact></SubtitleImpact>
      <InsightsSectionSec></InsightsSectionSec>
      <MetaInfo></MetaInfo>
      <Profile></Profile>
      <OpenPositionsButton></OpenPositionsButton>
      <Values2></Values2>
      <SubtitleLocation></SubtitleLocation>
      <LocationCard></LocationCard>
      <OpenButton2></OpenButton2>
    </div>
  );
};

export default HomeRouting;
