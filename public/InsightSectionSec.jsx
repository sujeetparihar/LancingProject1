import React from "react";

const InsightsSectionSec = () => {
  // Static hero content
  const heroImage = "golden.webp";
  const heroLink = "#";
  const heroText = "Ai for customer experience";
  const heroPara = "Our end to end guide to  implementing Generative AI";

  // Dynamic articles
  const articles = [
    {
      image: "Green.webp",
      link: "#",
      heading: "SOFTWARE ENGINEERING ",
      subHeading: "Discover three ways GenAI is enhancing digital products",
    },
    {
      image: "techy.webp",
      link: "#",
      heading: "GenAI Experiences",
      subHeading: "Mindsets matter: Create GenAl experiences consumers trust",
    },
    {
      image: "agency.webp",
      link: "#",
      heading: "MARKETING BEYOND PODCAST",
      subHeading: "What's next for performance marketing?",
    },
  ];

  return (
    <div className="w-full mt-8 sm:mt-16 md:mt-20 lg:mt-30 px-4 sm:px-8 md:px-16 lg:px-[185px]">
      {/* === Top Hero Section === */}
      <div className="flex flex-col md:flex-row w-full mb-12">
        {/* Hero Image Section (LEFT) */}
        <div className="w-full md:w-[1500px] h-[200px] sm:h-[220px] md:h-[240px] lg:h-[258px] xl:h-[280px]">
          <a href={heroLink} className="block w-full h-full">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </a>
        </div>

        {/* Hero Text Section (RIGHT) */}
                 <div className="w-full md:w-1/2 h-[200px] sm:h-[220px] md:h-[240px] lg:h-[258px] xl:h-[280px] pr-[16px] ">
          <p className=" px-4 text-2xl font-light   text-[16px]">{heroText}</p>
          <p className=" px-4 flex flex-wrap text-[40px] leading-12 font-light">
            {heroPara}
          </p>
        </div>
      </div>

      {/* === Dynamic Article Section === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-8 sm:mt-16 md:mt-20 lg:mt-30 gap-4 sm:gap-6 md:gap-2">
        {articles.map((article, index) => (
          <div key={index} className="mr-0 sm:mr-1 md:mr-2">
            {/* Article Image */}
            <div className="w-full ">
              <a href={article.link}>
                <img
                  src={article.image}
                  alt={`Article ${index + 1}`}
                  className="w-full h-auto object-cover"
                />
              </a>
            </div>

            {/* Article Text */}
            <div className="w-full max-w-md">
              <h1 className=" text-[10px] mt-5">{article.heading}</h1>
              <h3 className="text-[18px] mt-3 font-light">
                {article.subHeading}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSectionSec;