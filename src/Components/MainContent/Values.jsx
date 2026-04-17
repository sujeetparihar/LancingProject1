import React from "react";

const Values = () => {
  return (
    <div
      className="w-full min-h-screen bg-cover bg-center flex items-center justify-center text-center px-2 sm:px-4 py-8 sm:py-12"
      style={{
        backgroundImage: `url('/values.webp')`, // Make sure laptop.webp is in public/
      }}
    >
      <h1 className="text-white text-xl sm:text-2xl md:text-4xl lg:text-5xl font-light leading-relaxed max-w-xs sm:max-w-3xl md:max-w-4xl ">
        We make brands more valuable to customers.
        And customers more valuable to business.
      </h1>
    </div>
  );
};

export default Values;