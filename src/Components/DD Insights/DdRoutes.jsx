import React from "react";
import WorkInfo from "../OurWork/WorkInfo";
import ImageOfferingSection from "../MainContent/ImageOfferingSection";
import InsightCard from "./InsightCard";

const DdRoutes = () => {
  const homeData = {
    title: "INSIGHTS",
    para: `We believe that the right idea at the right moment can spark change and inspire action. Explore our insights on creative business transformation, future-proofing your business, and innovating to create great impact for all.  `,
  };

  return (
    <div>
      <WorkInfo homeData={homeData}></WorkInfo>
      <ImageOfferingSection></ImageOfferingSection>
      <InsightCard></InsightCard>
    </div>
  );
};

export default DdRoutes;
