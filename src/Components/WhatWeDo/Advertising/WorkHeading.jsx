import React from "react";

const WorkHeading = () => {
  const heading = "Our work in action";
  const subText = "We help brands emotionally connect with people. Here’s how.";

  return (
    <div className="py-16  px-50">
      <h2 className="text-3xl md:text-5xl font-extralight text-black mb-4 ">
        {heading}
      </h2>
      <p className="text-lg md:text-xl font-extralight">{subText}</p>
    </div>
  );
};

export default WorkHeading;
