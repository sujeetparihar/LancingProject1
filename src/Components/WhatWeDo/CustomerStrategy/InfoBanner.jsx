import React from "react";

const InfoBanner = () => {
  const data = {
    title: "A legacy of innovation",
    description:
      "Building on the heritage of two iconic brands, Doblin and Market Gravity, we apply our proven innovation expertise to every project.",
  };

  return (
    <section className="w-full bg-gradient-to-b from-gray-100 to-white py-16 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light mb-6 text-gray-900">
          {data.title}
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
          {data.description}
        </p>
      </div>
    </section>
  );
};

export default InfoBanner;
