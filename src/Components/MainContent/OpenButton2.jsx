import React from "react";
import { ArrowRight } from "lucide-react";

const OpenButton2 = ({ link = "/us/en/careers.html", label = "See all Locattions" }) => {
  return (
    <div className="flex justify-center py-12">
      <a
        href={link}
        className="flex items-center justify-center gap-2 px-8 py-4 w-100 border-2 rounded-full 
                   text-black text-sm tracking-widest uppercase 
                   hover:text-green-600 hover:border-green-600"
        aria-label="See all locations - to view the Deloitte jobs portal"
      >
        {label}
        <ArrowRight size={18} />
      </a>
    </div>
  );
};

export default OpenButton2;
