import React from "react";
import AllGold from "/public/AllGold.webp"; // adjust the path based on your project structure

const Values2 = () => {
  const text = "17,000+ minds over 47+ studios around the world";

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center flex items-center justify-center text-center px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12"
      style={{
        backgroundImage: `url(${AllGold})`,
      }}
    >
      <h1 className="text-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[64px] font-light leading-relaxed max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl">
        {text}
      </h1>
    </div>
  );
};

export default Values2;