import React from "react";

const ImageTray = () => {


  // Dynamic articles
  const articles = [
    {
      image: "Tech.webp",
      link: "#",
      heading: "SOFTWARE ENGINEERING ",
      subHeading: "Discover three ways GenAI is enhancing digital products",
    },
    {
      image: "lock.webp",
      link: "#",
      heading: "GenAI Experiences",
      subHeading: "Mindsets matter: Create GenAl experiences consumers trust",
    },
    {
      image: "Marketing.webp",
      link: "#",
      heading: "MARKETING BEYOND PODCAST",
      subHeading: "What's next for performance marketing?",
    },
  ];

  return (
    <div className="w-full mb-20 px-4 sm:px-20 lg:px-[185px]">
      {/* === Dynamic Article Section === */}
      <div className="grid grid-cols-1 md:grid-cols-3 mt-30 ">
        {articles.map((article, index) => (
          <div key={index} className=" mr-2 ">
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
            <div className="w-full max-w-md ">
              <h1 className=" text-[14px] mt-5">{article.heading}</h1>
              <h3 className="text-[24px] mt-3 font-light pr-20 ">
                {article.subHeading}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageTray;
