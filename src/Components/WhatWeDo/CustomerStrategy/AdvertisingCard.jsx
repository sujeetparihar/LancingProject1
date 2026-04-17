import React from "react";

const CardItem = ({ title, subtitle, image }) => (
  <div
    className="relative w-100 h-100 bg-cover bg-center flex items-center justify-center text-center px-50"
    style={{ backgroundImage: `url(${image})` }}
  >
    <div className="absolute inset-0 bg-black/40 " />
    <div className=" z-10 text-white whitespace-normal  ">
      <h2 className="text-[24px] font-semibold mb-2 px-20">{title}</h2>
      <p className="text-base">{subtitle}</p>
    </div>
  </div>
);

const AdvertisingCard = () => {
  const cards = [
    {
      title: "Advertising",
      subtitle: "We make sure customers can never forget you..",
      image: "/laptop.webp",
    },
    {
      title: "Branding",
      subtitle: "Our strategic insight makes your marketing budget seem bigger..",
      image: "/laptop.webp",
    },
    {
      title: "Marketing",
      subtitle: "We help meet your objectives one cart at a time.",
      image: "/laptop.webp",
    },
    {
      title: "Marketing",
      subtitle: "We help meet your objectives one cart at a time.",
      image: "/laptop.webp",
    },
    {
      title: "Marketing",
      subtitle: "We help meet your objectives one cart at a time.",
      image: "/laptop.webp",
    },
    {
      title: "Marketing",
      subtitle: "We help meet your objectives one cart at a time.",
      image: "/laptop.webp",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mx-30 my-10 ">
      {cards.map((card, idx) => (
        <CardItem
          key={idx}
          title={card.title}
          subtitle={card.subtitle}
          image={card.image}
        />
      ))}
    </div>
  );
};

export default AdvertisingCard;
