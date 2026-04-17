import React from "react";

const contentData = {
  heading: [
    `
    We combine human insight, industry expertise, and a deep,
    understanding of activation to develop strategies and capabilities that,
    have a measurable business impact.`,
  ],
  introParagraphs: [
    "Today’s customers are complex: They are selective, values-driven, and diverse, with unique identities, product desires, and information preferences that drive their purchasing behaviors. To better serve these customers, brands have also become more complex—and not always for the better. They struggle with issues like siloed teams, poor data management, and the challenges of adopting new technologies like artificial intelligence.",
    "Marketing leaders are tasked with designing innovative strategies to address these issues, and to engage with consumers efficiently and effectively.",
  ],
  subSection: {
    title: "Win (and keep) your customers with a streamlined strategy",
    description: [
      "Customer-focused leaders need to identify the right growth opportunities, design differentiated value propositions, modernize their omnichannel approach, and create distinct experiences to keep up with the customer.",
      "At Deloitte Digital, we empower organizations to cut through the competitive noise. We help leaders align their operations with the needs and desires of their customers while remaining agile enough to adapt to the ever-changing marketplace.",
    ],
  },
};

const InsightSection = () => {
  return (
    <section className="px-4 md:px-12 lg:px-24 py-10 max-w-7xl mx-auto">
      <h2 className="text-[40px] md:text-4xl lg:text-5xl font-normal leading-14 text-black">
        {contentData.heading.map((line, index) => (
          <span key={index}>
            {line}
            <br className="hidden md:block" />
          </span>
        ))}
      </h2>

      <div className="mt-8 space-y-4 text-[16px] text-gray-800">
        {contentData.introParagraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-[40px] md:text-[24px] font-semibold text-black mb-4">
          {contentData.subSection.title}
        </h3>

        <div className="space-y-4 text-[16px] text-gray-800">
          {contentData.subSection.description.map((desc, i) => (
            <p key={i}>{desc}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsightSection;
