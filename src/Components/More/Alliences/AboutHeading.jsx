import React from "react";

const AboutHeading = () => {
  const content = {
    text: `At Deloitte Digital, we combine our in-house capabilities and industry expertise with trusted technology organizations to deliver solutions for our clients that advance their business goals.`,
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-10 px-4 md:px-20 ml-50 ">
      <p className="text-lg md:text-xl lg:text-[40px] text-black max-w-4xl font-extralight leading-11">
        {content.text}
      </p>
    </section>
  );
};

export default AboutHeading;
