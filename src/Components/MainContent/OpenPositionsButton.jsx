import React from "react";
import { ArrowRight } from "lucide-react";

const OpenPositionsButton = () => {
  return (
    <div className="flex justify-center py-12 px-4 sm:px-6 md:px-8">
      <a
        href="/us/en/careers.html"
        className="flex items-center gap-2 px-8 py-4 border-[1.5px] rounded-full 
                   text-black text-sm tracking-widest uppercase 
                   hover:text-green-600 hover:border-green-600"
        aria-label="See all locations - to view the Deloitte jobs portal"
      >
        See all open positions
        <ArrowRight size={18} />
      </a>
    </div>
  );
};

export default OpenPositionsButton;