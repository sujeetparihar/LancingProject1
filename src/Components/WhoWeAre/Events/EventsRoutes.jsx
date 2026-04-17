import React from "react";
import WorkInfo from "../../OurWork/WorkInfo";
import EventCards from "./EventCards";
import OpenButton2 from "../../MainContent/OpenButton2";

const EventsRoutes = () => {
  const homeData = {
    title: "EVENTS",
    para: `From big ideas launched on some of the business world’s biggest stages, to intimate fireside chats with C-suite leaders charting the future of customer experience, we show up at the events that matter. And we’d love to see you there.​  `,
  };

  return (
    <div>
      <WorkInfo homeData={homeData}></WorkInfo>
      <EventCards></EventCards>
      <OpenButton2 />
    </div>
  );
};

export default EventsRoutes;
