import React from "react";

const CloudeCard = () => {
  const cards = [
    {
      imageUrl: "/laptop.webp",
      heading: "Adobe",
      description: `RevCloud in a Box, created in collaboration with Salesforce Revenue Cloud Advanced, is our end-to-end solution for managing revenue lifecycles across businesses. ",
      linkText: "Explore`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `TrueServe™ is our integrated suite of leading contact center technologies and industry-specific accelerators that help you deliver the right service, on the right channel, right now.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
    {
      imageUrl: "/laptop.webp",
      description: `Agent Advantage™ for Salesforce empowers clients across service, sales, and more to supercharge their AI agents with enhanced context and precision.`,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  py-6 w-300 mx-auto px-50">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white overflow-hidden text-black p-2 space-y-4 mb-45 "
        >
          {/* Image */}
          <div className="h-20 w-full">
            <img
              src={card.imageUrl}
              alt={card.heading}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Description */}
          <p className="text-[24px] font-extralight text-gray-800 leading-7 pr-1">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CloudeCard;
