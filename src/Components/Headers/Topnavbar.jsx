import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, X } from "lucide-react";

const Topnavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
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

  return (
    <>
      <div className="language-selector-navcontainer mr-4 h-14 items-center justify-end bg-transparent hidden md:flex text-gray-800 ">
        <div className="cmp-container flex w-full items-center justify-end space-x-8">
          <div className="cmp-countryselector flex relative">
            <button
              aria-label="SELECT COUNTRY"
              aria-haspopup="true"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(true)}
              className="flex h-6 cursor-pointer items-center gap-2 text-white text-[10px] font-bold uppercase tracking-widest"
            >
              <Globe className="h-4 w-4" />
              <span className="country">{selectedCountry}</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <button
            id="close-btn"
            aria-label="Close"
            className="icon-close-button flex cursor-pointer"
            onClick={() => console.log("Close button clicked")}
          >
            <X className="h-5 w-5 text-gray-700" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white text-black overflow-y-auto flex-col justify-center content-center p-8 ">
          <div className="flex justify-between items-start mb-8 ">
            <h2 className="text-3xl sm:text-4xl font-light ">
              Choose your country or region
            </h2>

            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-black"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 font-light text-[14px]  ">
            {countries.map((country) => (
              <div
                key={country}
                className="cursor-pointer hover:underline"
                onClick={() => {
                  setSelectedCountry(country);
                  setIsOpen(false);
                }}
              >
                {country}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Topnavbar;
