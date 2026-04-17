import React from "react";
import { ArrowRight } from "lucide-react";

const FeatureAdd = () => {
  const cardds = {
    heading: "FEATURED ACCELERATORS",
    button: "Learn More",
  };

  const cards = [
    {
      title: "TrustID™",
      description:
        "The Human Experience (HX™) TrustID™ is a data-driven tool that identifies trust strengths and deficits—so you can start closing the gaps. What’s your business’ trust score?",
    },
    {
      title: "BrandWorth™",
      description:
        "BrandWorth™ is a powerful new way to measure the impact of brand investment. Make brand a C-suite priority and drive growth for your business with BrandWorth™.",
    },
    {
      title: "Human Experience™",
      description:
        "HX™ helps leaders who are responsible for their organization’s customer, workforce, and partner experiences create valuable solutions that put humans first.",
    },
    // More cards...
  ];

  return (
    <div className="bg-white py-12 px-4 sm:px-10 text-center">
      <h2 className="text-lg font-light uppercase tracking-wide mb-8 text-black">
        {cardds.heading}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 h-130">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-black text-white  p-10 text-center flex flex-col justify-between h-full"
          >
            <div className="">
              <h3 className="text-[40px] mb-4">{card.title}</h3>
              <p className="text-[24px] font-light px-10 ">
                {card.description}
              </p>
            </div>
            <div className="mt-2 mb-10  flex justify-center items-center ">
              <button className=" flex items-center gap-2  text-[20px] hover:underline ">
                {cardds.button} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureAdd;
