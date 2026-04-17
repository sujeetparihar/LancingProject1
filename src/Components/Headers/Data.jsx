import React from "react";
import { ArrowRight } from "lucide-react";

const Data = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">


      {/* Content Layer */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-24">
        <div className="max-w-4xl">
          {/* Section Label */}
          <div className="">
            <span className="text-white text-sm sm:text-lg uppercase tracking-widest font-light">
              Fan Experience
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-white text-4xl text-[40px] font-light leading-tight mb-10">
            We helped the <span className="font-semibold">WNBA</span> elevate
            its game with a{" "}
            <span className="block mt-2">leveled-up app</span>
          </h1>

          {/* Button */}
          <button className="group flex items-center gap-3 px-20 py-4 bg-white text-black border-2 rounded-full r hover:text-green-600 hover:border-green-600 transition-all duration-300 transform">
            <span className="text-sm lg:text-base font-medium tracking-wider uppercase">
              Explore Our Work
            </span>
            <ArrowRight
              size={20}
              className=""
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Data;
