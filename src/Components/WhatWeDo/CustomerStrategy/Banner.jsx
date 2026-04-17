import React from "react";

const Banner = () => {
  const data = {
    backgroundImage: "BannerHere.webp",
    quote:
      "The collaboration and experience across retail and digital experiences from Deloitte Digital enabled us to transform our company—and not just deliver a digital store but truly deliver for the fearlessly independent.",
    name: "Damien Leigh",
    title: "SVP Direct to Consumer, New Balance",
  };

  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat py-24 px-4 text-white text-center flex items-center justify-center my-20"
      style={{
        backgroundImage: `url(${data.backgroundImage})`,
        minHeight: "400px",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-xl md:text-2xl font-light mb-6 leading-relaxed">
          “{data.quote}”
        </p>
        <p className="font-semibold text-white">{data.name}</p>
        <p className="text-sm text-white">{data.title}</p>
      </div>
    </div>
  );
};

export default Banner;
