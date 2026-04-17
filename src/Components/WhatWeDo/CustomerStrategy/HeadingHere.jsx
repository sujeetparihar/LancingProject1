import React from "react";

const HeadingHere = () => {
  const heading = { heading: "Our strategy capabilities" };

  return (
    <div>
      <div>
        <h1 className="text-[40px] p-20">{heading.heading}</h1>
      </div>
    </div>
  );
};

export default HeadingHere;
