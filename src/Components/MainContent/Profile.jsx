import React from "react";

const Profile = () => {
  const cards = [
    {
      title: "Strategy",
      desc: "We turn human insight, industry expertise, and business instinct into strategic advantage. Ready to transform bold ideas into measurable business impact? This may be the place for you.",
      author: "MEET A TEAM MEMBER",
    },
    {
      title: "Design",
      desc: "Creating surprising and delightful experiences—and simplifying things for people and businesses alike—that's where our designers excel.",
      author: "MEET A TEAM MEMBER",
    },
    {
      title: "Technology",
      desc: "Whether it's helping clients enhance their digital strategy capabilities or architecting large-scale system implementations—we deliver.",
      author: "MEET A TEAM MEMBER",
    },
    {
      title: "Data",
      desc: "We harness the power of analytics, automation, and AI to help our clients uncover hidden insights from data.",
      author: "MEET A TEAM MEMBER",
    },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-10 py-6 md:py-10 bg-white text-lg sm:text-xl md:text-[24px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 px-4 sm:px-8 md:px-12 lg:px-20">
        {cards.map((card, index) => (
          <div key={index} className="px-2 sm:px-4 md:px-6 lg:px-30">
            <h2 className="mb-2 sm:mb-3 font-extralight text-3xl sm:text-4xl md:text-5xl lg:text-[56px]">
              {card.title}
            </h2>
            <p className="font-light text-gray-700 mb-4 sm:mb-5 md:mb-6 text-base sm:text-lg md:text-xl lg:text-[24px] leading-relaxed">
              {card.desc}
            </p>
            <p className="uppercase text-xs sm:text-sm md:text-[16px] pb-6 sm:pb-8 md:pb-10">
              {card.author}
            </p>
            <img
              src={`https://randomuser.me/api/portraits/men/${index + 10}.jpg`}
              alt="Team"
              className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 rounded-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;