import React from "react";
import WorkInfo from "../../OurWork/WorkInfo";
import Podcasts from "./Podcasts";
import InsightCard from "../InsightCard";

const PodcastRoutes = () => {
  const homeData = {
    title: "PODCASTS",
    para: `From groundbreaking marketing strategies unveiled by industry visionaries to in-depth conversations with business leaders shaping the future of commerce, our podcasts bring you the insights that matter most. Tune in to explore the trends and tactics driving success in today's dynamic market.`,
  };
  return (
    <div>
      <WorkInfo homeData={homeData}></WorkInfo>
      <Podcasts></Podcasts>
      <InsightCard></InsightCard>
    </div>
  );
};

export default PodcastRoutes;
