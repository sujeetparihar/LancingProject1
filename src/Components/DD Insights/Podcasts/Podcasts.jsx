import React from "react";

const podcastData = [
  {
    button: "Listen Now",
    title: "Marketing Beyond",
    host: "Alan B. Hart",
    description:
      "Join Alan B. Hart as he dives into conversations with leading chief marketing officers and business innovators. Get inspired by marketing trailblazers and stay ahead of industry trends.",
    image: "laptop.webp",
  },
  {
    button: "Listen Now",
    title: "Digital Leadership",
    host: "Sarah Nguyen",
    description:
      "Explore insights on digital transformation, innovation, and the future of leadership in a connected world.",
    image: "laptop.webp",
  },
  {
    button: "Listen Now",
    title: "The Tech Edge",
    host: "Jason Liu",
    description:
      "Get the edge in tech with expert talks on emerging technologies, product innovation, and agile teams.",
    image: "laptop.webp",
  },
];

const PodcastSection = () => {
  return (
    <div className="max-w-7xl mx-40 px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
        Podcast Shows
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {podcastData.map((podcast, index) => (
          <div key={index} className="  flex flex-col">
            <img
              src={podcast.image}
              alt={podcast.title}
              className="w-full h-60  object-cover mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {podcast.title}
            </h3>
            <p className="text-gray-700 text-sm mb-6">{podcast.description}</p>
            <button className="mt-auto w-40  items-center gap-2 border border-black px-2 py-2 rounded-full text-sm font-medium hover:bg-black hover:text-white transition">
              {podcast.button} <span className="text-lg">→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PodcastSection;
