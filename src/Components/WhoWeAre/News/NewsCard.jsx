import React from "react";

const NewsHighlight = () => {
  const news = [
    {
      news: "News",
      total: 164,
      category: "M M + M",
      title:
        "Deloitte Digital named top health care marketing agency on 2025 MM+M Agency 100 list",
      description:
        "Deloitte Digital has defended its spot atop the MM+M Agency 100 list.",
      tag: "news coverage",
      date: "Jun 11, 2025",
    },
    {
      news: "News",
      total: 164,
      category: "M M + M",
      title:
        "Deloitte Digital named top health care marketing agency on 2025 MM+M Agency 100 list",
      description:
        "Deloitte Digital has defended its spot atop the MM+M Agency 100 list.",
      tag: "news coverage",
      date: "Jun 11, 2025",
    },
    {
      news: "News",
      total: 164,
      category: "M M + M",
      title:
        "Deloitte Digital named top health care marketing agency on 2025 MM+M Agency 100 list",
      description:
        "Deloitte Digital has defended its spot atop the MM+M Agency 100 list.",
      tag: "news coverage",
      date: "Jun 11, 2025",
    },
    {
      news: "News",
      total: 164,
      category: "M M + M",
      title:
        "Deloitte Digital named top health care marketing agency on 2025 MM+M Agency 100 list",
      description:
        "Deloitte Digital has defended its spot atop the MM+M Agency 100 list.",
      tag: "news coverage",
      date: "Jun 11, 2025",
    },
    {
      news: "News",
      total: 164,
      category: "M M + M",
      title:
        "Deloitte Digital named top health care marketing agency on 2025 MM+M Agency 100 list",
      description:
        "Deloitte Digital has defended its spot atop the MM+M Agency 100 list.",
      tag: "news coverage",
      date: "Jun 11, 2025",
    },
    // You can add more unique entries if needed...
  ];

  return (
    <div className="w-full bg-white text-black px-4 py-8 md:px-16 space-y-12 mt-20 mx-35">
      {/* Header */}
      <div className="text-sm text-gray-600 uppercase tracking-wider font-semibold mb-6">
        News ({news.length})
      </div>

      {/* News Items */}
      {news.map((item, index) => (
        <div key={index} className="max-w-5xl mb-40">
          <p className="text-xs font-semibold text-gray-700 mb-2">
            {item.category}
          </p>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-light leading-snug mb-4">
            {item.title}
          </h1>
          <p className="text-sm text-gray-700 mb-4">{item.description}</p>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
              {item.tag}
            </span>
            <span>•</span>
            <span>{item.date}</span>
            <span className="text-xl font-light">→</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsHighlight;
