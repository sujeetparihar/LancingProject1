import React from "react";

const CommerceSection = () => {
  const sectionData = {
    heading:
      "Today’s commerce leaders must navigate rapidly changing conditions, including increased customer expectations, supply chain upheaval to new business models, staffing challenges, and emerging technologies that are affecting every step of the customer journey, from lead to loyalty.",

    subheading: "The complexity of today's landscape",

    paragraphs: [
      "Technologies and methods of digital engagement that once seemed cutting-edge have become commonplace across industries. A digital transaction is no longer the finish line, but a building block for your brand.",
      "Delivering sustained value from lead to loyalty is the key to unlocking new growth for today’s e-commerce business leaders. In this environment, your brand’s e-commerce strategies, channels, and capabilities cannot simply move at the speed of business. They need to move at the speed of want.",
    ],

    ctaText: "Begin Your Digital Commerce Transformation ↗",
  };

  const handleClick = () => {
    console.log("CTA clicked");
    // you can add navigation logic here
  };

  return (
    <section className="bg-white text-black px-6 md:px-20 py-16 m-b20 ">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-light leading-tight mb-8">
          {sectionData.heading}
        </h1>

        <h2 className="text-2xl font-light mb-4">{sectionData.subheading}</h2>

        <div className="text-sm md:text-base text-gray-700 space-y-4 mb-10">
          {sectionData.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <button
          onClick={handleClick}
          className="bg-black text-white px-8 py-4 rounded-full uppercase tracking-wider text-sm hover:bg-gray-900 transition-all duration-300"
        >
          {sectionData.ctaText}
        </button>
      </div>
    </section>
  );
};

export default CommerceSection;
