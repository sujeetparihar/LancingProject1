import React from "react";

const LocationCard = () => {
  const locations = [
    {
      imageUrl: "laptop.webp",
      Heading: "Denver",
      Para: "Denver is known for its vibrant tech scene and beautiful mountain views.",
    },
    {
      imageUrl: "laptop.webp",
      Heading: "San Francisco",
      Para: "A global hub for startups and innovation in Silicon Valley.",
    },
    {
      imageUrl: "laptop.webp",
      Heading: "New York",
      Para: "Home to financial giants and a fast-paced tech environment.",
    },
    {
      imageUrl: "laptop.webp",
      Heading: "Austin",
      Para: "An emerging tech capital with a thriving cultural scene.",
    },
    {
      imageUrl: "laptop.webp",
      Heading: "Seattle",
      Para: "Known for cloud computing leaders and lush green landscapes.",
    },
    {
      imageUrl: "laptop.webp",
      Heading: "Boston",
      Para: "Famous for its universities and healthcare tech startups.",
    },
   
  ];

  return (
    <div className="w-full px-4 sm:px-6 md:px-10 lg:px-30 py-6 sm:py-8 md:py-10 lg:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-2 ">
        {locations.map((loc, index) => (
          <div key={index} className="flex flex-col  mb-20">
            {/* Image */}
            <img
              src={loc.imageUrl}
              alt={loc.Heading}
              className="  object-cover h-80"
            />

            {/* Heading */}
            <h2 className="mt-4 text-lg sm:text-xl font-semibold text-gray-800">
              {loc.Heading}
            </h2>

            {/* Paragraph */}
            <p className="mt-2 text-lg sm:text-[25px] font-light text-gray-600">
              {loc.Para}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationCard;
