import React from "react";

const InvationBanner = ({
  backgroundImage = "/BlueBanner.jpg",
  subtitle = "Get Innovative",
  title = "Explore the Ten Types of Innovation",
  buttonText = "TEN TYPES OF INNOVATION →",
  subtitleClass = "text-sm tracking-widest uppercase text-black mb-2",
  titleClass = "text-4xl  font-light text-black mb-6",
  buttonClass = "bg-black text-white py-3 px-6 rounded-full tracking-widest text-xs hover:bg-gray-900 transition ",
  containerHeight = "h-80",
}) => {
  return (
    <div
      className={`w-full ${containerHeight} flex items-center justify-center bg-cover bg-center`}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
      }}
    >
      <div className=" text-white max-w-3xl">
        <p className={subtitleClass}>{subtitle}</p>
        <h1 className={titleClass}>{title}</h1>
        <button className={buttonClass}>{buttonText}</button>
      </div>
    </div>
  );
};

export default InvationBanner;
