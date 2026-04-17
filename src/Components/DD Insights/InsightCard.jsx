import React from "react";

const insights = [
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  {
    category: "Enterprise Technology & Performance",
    title: "How to transform your contact center with AI",
    description:
      "When our clients want to bring artificial intelligence (AI) tools into their contact centers, we see a series of common pain points that can be avoided with the right strategy...",
    image: "/laptop.webp",
    tag: "perspective",
    date: "Jul 17, 2025",
    readTime: "6 minute read",
    author: "Tim McDougal",
    authorImage: "/laptop.webp",
  },
  
  
];

const InsightCard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      {insights.map((item, index) => (
        <div
          key={index}
          className="bg-white p-6 md:p-10 flex flex-col md:flex-row justify-between items-start gap-6 border-b"
        >
          {/* Text Content */}
          <div className="flex-1">
            <p className="text-sm uppercase tracking-widest font-medium text-gray-600 mb-1">
              {item.category}
            </p>
            <h2 className="text-3xl font-light text-gray-900 mb-4 leading-tight">
              {item.title}
            </h2>
            <p className="text-gray-700 text-base mb-6">{item.description}</p>

            {/* Tag + Date + Read Time */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4">
              <span className="bg-gray-100 px-3 py-1 rounded-full font-medium text-gray-700">
                {item.tag}
              </span>
              <span>• {item.date}</span>
              <span>• {item.readTime}</span>
              <span className="text-xl">→</span>
            </div>

            {/* Author */}
            <div className="flex items-center gap-3">
              <img
                src={item.authorImage}
                alt={item.author}
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="text-gray-800 font-medium">{item.author}</span>
            </div>
          </div>

          {/* Image */}
          <div className="w-100  flex-shrink-0">
            <img
              src={item.image}
              alt="Article Visual"
              className=" w-full object-cover h-80"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default InsightCard;
