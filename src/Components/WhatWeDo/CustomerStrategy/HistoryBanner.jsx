import React from "react";

const historyData = [
  {
    image: "/oldman.webp",
    description:
      "In 1981, Jay Doblin and Larry Keely founded Doblin to prove that design processes can help solve large-scale business challenges.",
  },
  {
    image: "/oldman2.webp",
    description:
      "In 1997, Doblin launched an exhaustive research study to develop the Compelling Experiences model (a precursor to the well-known 5E’s model), sharing this landmark framework for understanding customer experiences that was first presented at TED.",
  },
  {
    image: "/books2.webp",
    description:
      "In 2013, Deloitte acquired the Monitor Group, a global business strategy consultancy—and with it came Doblin—the start of Deloitte Digital’s innovation practice. Market Gravity, a proposition design company, joined the firm in 2017 to form Deloitte Digital’s Applied Design & Innovation practice.",
  },
];

const HistoryBanner = () => {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {historyData.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <img
              src={item.image}
              alt={`Innovation step ${idx + 1}`}
              className="mb-6 max-h-80 h-80 object-cover"
            />
            <p className="text-gray-700 text-[14px]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HistoryBanner;
