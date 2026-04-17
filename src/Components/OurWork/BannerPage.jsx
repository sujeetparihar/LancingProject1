import React from "react";
import CaseStudyBanner from "./CaseStudyBanner";

const BannerPage = () => {
  return (
    <CaseStudyBanner
      imageUrl="/sales.jpg"
      category="Salesforce"
      title="Transforming Salesforce's employee experience with Agentforce"
      tags={[
        "Salesforce",
        "Employee Experience",
        "Customer service",
        "Artificial Intelligence (AI)",
        "Future of work",
      ]}
    />
  );
};

export default BannerPage;
