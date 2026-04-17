import { Heading } from "lucide-react";
import React, { useState } from "react";
const helpData1 = [
  {
    Heading: ["Here's how", "we can help", "you"],
  },
];

const helpData = [
  {
    number: "01",
    title: "Customer growth strategy",
    summary: "We help you unlock sustainable growth.",
    description:
      "Our teams help develop strategies to expand your customer base, boost engagement, and maximize revenue from new and existing customers.",
    services: [
      "Go-to-market strategy",
      "Customer segmentation",
      "New value proposition",
      "Market strategy and share",
      "Digital transformation",
    ],
  },
  {
    number: "02",
    title: "Commercial operating model",
    summary: "Boost your commercial efficiency.",
    description:
      "We help redesign operating models to support growth, reduce friction, and enable better decision-making.",
    services: [
      "Sales structure & incentives",
      "Operational excellence",
      "Performance management",
    ],
  },
  {
    number: "03",
    title: "Brand transformation",
    summary: "Evolve your brand for future relevance.",
    description:
      "From positioning to visual identity, we help brands stay resonant and competitive in dynamic markets.",
    services: ["Brand strategy", "Repositioning", "Customer perception"],
  },
  {
    number: "04",
    title: "Omnichannel experience design & transformation",
    summary: "Create seamless customer experiences.",
    description:
      "We design end-to-end experiences that drive loyalty across all channels.",
    services: [
      "Customer journey mapping",
      "UX/UI design",
      "Digital ecosystem planning",
    ],
  },
  {
    number: "05",
    title: "Digital strategy & mobilization",
    summary: "Lead with digital-first thinking.",
    description:
      "Helping organizations prioritize and execute digital initiatives with agility and clarity.",
    services: ["Digital roadmap", "Tech enablement", "Agile delivery"],
  },
];

export default function HelpData() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) =>
    setActiveIndex(activeIndex === index ? null : index);

  return (
    <div className="flex flex-col md:flex-row max-w-6xl mx-auto py-10 px-4 gap-6">
      <div className="flex-1 text-3xl md:text-5xl font-light leading-tight">
        Here's how <br /> we can help you
      </div>

      <div className="flex-1 space-y-6 w-full">
        {helpData.map((item, idx) => (
          <div key={idx} className="border-b pb-4">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleIndex(idx)}
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl font-light">{item.number}</div>
                <div className="text-lg font-medium">{item.title}</div>
              </div>
              <div className="text-2xl">{activeIndex === idx ? "▲" : "▼"}</div>
            </div>

            {activeIndex === idx && (
              <div className="mt-4 ml-12">
                <p className="font-semibold">{item.summary}</p>
                <p className="mt-1 text-sm text-gray-700">{item.description}</p>
                <div className="mt-3">
                  <p className="font-medium">Related services include:</p>
                  <ul className="list-disc list-inside text-sm text-gray-800 mt-1">
                    {item.services.map((service, i) => (
                      <li key={i}>{service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
