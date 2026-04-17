import React from "react";

const Heading = () => {
  const data = {
    title:
      "Creating great experiences starts with you. We need your ideas to help shape what’s to come for our industry and beyond.​",

    paragraph:
      "We aim to make things great—not just for our business, but for our clients and communities, near and far. We do this by celebrating what’s different and reimagining what’s possible. We bring together strategists, researchers, designers, creatives, engineers, and industry specialists to create innovative solutions for today’s (and tomorrow's) most pressing business problems. Interested in transforming ideas into impact?",
  };

  return (
    <section className="px-4 py-12 md:px-20 lg:px-50 bg-gradient-to-b from-white to-gray-50 text-black">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl  mb-6">{data.title}</h1>
        <p className="text-base sm:text-lg  text-gray-700">
          {data.paragraph}
        </p>
      </div>
    </section>
  );
};

export default Heading;
