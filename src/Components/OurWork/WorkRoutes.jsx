import React from "react";
import WorkInfo from "./WorkInfo";
import CaseStudyBanner from "./CaseStudyBanner";
import Profile from "./Profile";

const WorkRoutes = () => {
  const homeData = {
    title: "Our Work",
    para: `From ideation to realization, we connect innovation with intellectual rigor to drive growth across the entire customer experience. We blend art and science, design and engineering, and use creativity to deliver smarter, more effective solutions to our clients' toughest business problems. `,
  };

  return (
    <div>
      <WorkInfo homeData={homeData}></WorkInfo>
      <CaseStudyBanner></CaseStudyBanner>
      <Profile></Profile>
    </div>
  );
};

export default WorkRoutes;
