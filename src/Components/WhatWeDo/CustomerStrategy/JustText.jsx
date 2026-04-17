import React from "react";

const JustText = () => {
  const textLines = [
    "Since then, we've continued to pioneer innovation,",
    "helping leading organizations navigate turbulent",
    "environments, unearth opportunities, and spur",
    "ongoing growth.",
  ];

  return (
    <div className="flex items-center justify-center px-4 mb-20">
      <div className="text-center font-extralight sm:text-xl md:text-2xl lg:text-3xl text-gray-800  max-w-4xl">
        {textLines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>
    </div>
  );
};

export default JustText;
