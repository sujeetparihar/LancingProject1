import React, { useState } from "react";
import { ChevronDown, X } from "lucide-react";

const DeloitteFooter = () => {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("United States");

  const countries = [
    "ARGENTINA",
    "CHINA",
    "GERMANY",
    "ITALY",
    "NETHERLANDS",
    "ROMANIA",
    "TAIWAN",
    "AUSTRALIA",
    "COLOMBIA",
    "GREECE",
    "JAPAN",
    "NEW ZEALAND",
    "S-LATAM",
    "THAILAND",
    "AUSTRIA",
    "COSTA RICA",
    "HONG KONG",
    "KOREA",
    "NORDICS",
    "SINGAPORE",
    "TÜRKIYE",
    "BELGIUM",
    "CZECH REPUBLIC",
    "HUNGARY",
    "LUXEMBOURG",
    "NORWAY",
    "SOUTH AFRICA",
    "UNITED KINGDOM",
    "BRAZIL",
    "DENMARK",
    "INDIA",
    "MALAYSIA",
    "PERU",
    "SOUTHEAST ASIA",
    "UNITED STATES",
    "CANADA",
    "EGYPT",
    "INDONESIA",
    "MALTA",
    "PHILIPPINES",
    "SPAIN",
    "URUGUAY",
    "CENTRAL EUROPE",
    "FINLAND",
    "IRELAND",
    "MEXICO",
    "POLAND",
    "SWEDEN",
    "VIETNAM",
    "CHILE",
    "FRANCE",
    "ISRAEL",
    "MIDDLE EAST",
    "PORTUGAL",
    "SWITZERLAND",
  ];

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsLocationModalOpen(false);
  };

  return (
    <>
      <footer className="bg-black text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-24">
            {/* Left Column - Deloitte Digital */}
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-white text-xl sm:text-2xl lg:text-3xl font-light">
                Deloitte Digital
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                We create great brand experiences by combining the powers of
                creativity, technology, and consultancy. Why? To make great
                things happen for our clients, communities, and beyond.
              </p>

              {/* Social Media Section */}
              <div className="pt-4 sm:pt-8 lg:pt-12">
                <h3 className="text-gray-400 text-xs font-medium tracking-widest uppercase mb-4 sm:mb-6">
                  Follow us to create great impact
                </h3>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-400 transition-colors">
                    <span className="text-sm font-semibold">in</span>
                  </button>
                  <button className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-400 transition-colors">
                    <span className="text-sm font-bold">f</span>
                  </button>
                  <button className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-400 transition-colors">
                    <span className="text-sm font-bold">X</span>
                  </button>
                  <button className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-400 transition-colors">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-current"></div>
                  </button>
                  <button className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-400 transition-colors">
                    <div className="w-2.5 h-1.5 sm:w-3 sm:h-2 bg-current"></div>
                  </button>
                  <button className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-400 transition-colors">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-current relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-1.5 h-3 sm:w-2 sm:h-4 border-l border-current"></div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column - Deloitte */}
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-white text-xl sm:text-2xl lg:text-3xl font-light">
                Deloitte
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Alongside all of Deloitte, we foster the connections necessary
                to shape a better future for our clients, our culture, our
                society, and our planet.
              </p>

              {/* Visit Deloitte Button */}
              <button className="group border border-gray-600 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center space-x-2 sm:space-x-3 hover:border-gray-400 transition-all duration-300 w-full sm:w-auto justify-center sm:justify-start">
                <span className="text-xs font-medium tracking-widest uppercase text-gray-300">
                  Visit Deloitte.com
                </span>
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white flex items-center justify-center">
                  <svg
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17l9.2-9.2M17 17V7H7"
                    />
                  </svg>
                </div>
              </button>

              {/* Location Selector */}
              <div className="pt-4 sm:pt-8 lg:pt-12">
                <h3 className="text-gray-400 text-xs font-medium tracking-widest uppercase mb-3 sm:mb-4">
                  Change Location
                </h3>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-600 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                  </div>
                  <button
                    onClick={() => setIsLocationModalOpen(true)}
                    className="flex items-center space-x-1 sm:space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span className="text-sm font-normal">
                      {selectedCountry}
                    </span>
                    <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer - separate section */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-3 sm:space-y-0">
              <div className="flex flex-wrap gap-4 sm:gap-6 text-xs text-gray-400">
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Privacy
                </a>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Legal
                </a>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Cookie
                </a>
              </div>
              <div className="text-xs text-gray-400 text-left sm:text-right">
                Copyright © 2025 Deloitte Global Services Limited. All rights
                reserved
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Location Modal - Full Screen with Responsive Layout */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col">
          {/* Header Section */}
          <div className="flex justify-between items-start sm:items-center px-4 sm:px-8 lg:px-16 py-6 sm:py-8 border-b border-gray-200">
            <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-light text-gray-800 pr-4 leading-tight">
              Choose your country or region
            </h1>
            <button
              onClick={() => setIsLocationModalOpen(false)}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>

          {/* Content Section - Responsive Grid */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:py-12">
            <div className="w-full max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-x-4 sm:gap-x-6 lg:gap-x-8 xl:gap-x-12 gap-y-4 sm:gap-y-6 lg:gap-y-8">
                {countries.map((country) => (
                  <button
                    key={country}
                    onClick={() => handleCountrySelect(country)}
                    className={`text-left text-sm font-normal hover:text-blue-600 transition-colors py-2 px-1 rounded ${
                      country === selectedCountry.toUpperCase()
                        ? "text-blue-600"
                        : "text-gray-700"
                    }`}
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeloitteFooter;
