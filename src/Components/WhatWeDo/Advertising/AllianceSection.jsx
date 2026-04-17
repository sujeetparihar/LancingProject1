import React from "react";
import { ArrowRight } from "lucide-react";

const AllianceSection = () => {
  const data = {
    text: "We are also members of the",
    linkText: "MACH Alliance",
    linkUrl: "#", // Update with actual URL if needed
    buttonText: "Explore all our alliances",
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] px-4 text-center">
      <p className="text-lg text-gray-800">
        {data.text}{" "}
        <a href={data.linkUrl} className="underline hover:text-blue-600">
          {data.linkText}
        </a>
        .
      </p>

      <button className="mt-6 bg-black text-white px-8 py-3 rounded-full flex items-center gap-2 hover:opacity-90 transition">
        <span className="tracking-widest text-xs uppercase">
          {data.buttonText}
        </span>
        <ArrowRight size={18} />
      </button>
    </div>
  );
};

export default AllianceSection;
