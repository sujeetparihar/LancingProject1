import React from "react";

const CaseStudyBanner = () => {
  const cardData = [
    {
      imageUrl: "sales.jpg",
      category: "Design",
      title: "Modern UI Inspiration",
      tags: ["UI", "UX", "Figma"],
    },
    {
      imageUrl: "Home.jpg",
      category: "Development",
      title: "React Hooks Guide",
      tags: ["React", "JavaScript", "Hooks"],
    },
    {
      imageUrl: "Mobile.jpg",
      category: "Marketing",
      title: "Social Media Growth",
      tags: ["React", "JavaScript", "Hooks"], // default empty
    },
    {
      imageUrl: "Lp.jpg",
      category: "Marketing",
      title: "Social Media Growth",
      tags: ["React", "JavaScript", "Hooks"], // default empty
    },
    {
      imageUrl: "Newy.jpg",
      category: "Marketing",
      title: "Social Media Growth",
      tags: ["React", "JavaScript", "Hooks"], // default empty
    },
    {
      imageUrl: "Newy.jpg",
      category: "Marketing",
      title: "Social Media Growth",
      tags: ["React", "JavaScript", "Hooks"], // default empty
    },
  ];

  return (

      <div className="w-full relative ">
        {cardData.map(({ imageUrl, category, title, tags = [] }, index) => (
          <div key={index} className="w-full relative  mb-50">
            {/* Banner Image */}
            <div className="relative w-full  h-[500px] md:h-[700px] ">
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt={title || "Case Study Banner"}
                  className="w-full h-full object-cover px-40"
                />
              )}

              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-white px-4 sm:px-8 py-6 mx-60">
                <div className="text-center">
                  <p className="text-xs tracking-widest text-gray-500 font-semibold uppercase">
                    {category}
                  </p>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-light mt-2">
                    {title}
                  </h2>
                  {tags.length > 0 && (
                    <div className="text-sm text-gray-500 mt-3 flex flex-wrap justify-center gap-2">
                      {tags.map((tag, index) => (
                        <React.Fragment key={index}>
                          <span>{tag}</span>
                          {index !== tags.length - 1 && <span>|</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
  );
};

export default CaseStudyBanner;
