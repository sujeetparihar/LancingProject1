import React from "react";

const LocationCard = () => {
  const locations = [
    {
      imageUrl: "laptop.webp",
      name: "Atlanta",
      addressLines: ["1230 Peachtree St. NE", "Atlanta, GA 30309", "USA"],
      mapUrl: "https://maps.google.com?q=Atlanta",
      phone: "+1 404-631-2000",
    },
    {
      imageUrl: "laptop.webp",
      name: "Austin",
      addressLines: ["1009 S Congress Ave #3-150", "Austin, TX 78704", "USA"],
      mapUrl: "https://maps.google.com?q=Austin",
      phone: "+1 512-691-2300",
    },
    {
      imageUrl: "laptop.webp",
      name: "Chicago",
      addressLines: ["111 S Wacker Dr, Suite 1800", "Chicago, IL 60606", "USA"],
      mapUrl: "https://maps.google.com?q=Chicago",
      phone: "+1 312-486-1000",
    },
    {
      imageUrl: "laptop.webp",
      name: "Denver",
      addressLines: ["1455 16th St, Suite 307", "Denver, CO 80202", "USA"],
      mapUrl: "https://maps.google.com?q=Denver",
      phone: "+1 303-446-6920",
    },
    {
      imageUrl: "laptop.webp",
      name: "Denver",
      addressLines: ["1455 16th St, Suite 307", "Denver, CO 80202", "USA"],
      mapUrl: "https://maps.google.com?q=Denver",
      phone: "+1 303-446-6920",
    },
    {
      imageUrl: "laptop.webp",
      name: "Denver",
      addressLines: ["1455 16th St, Suite 307", "Denver, CO 80202", "USA"],
      mapUrl: "https://maps.google.com?q=Denver",
      phone: "+1 303-446-6920",
    },
    {
      imageUrl: "laptop.webp",
      name: "Denver",
      addressLines: ["1455 16th St, Suite 307", "Denver, CO 80202", "USA"],
      mapUrl: "https://maps.google.com?q=Denver",
      phone: "+1 303-446-6920",
    },
    {
      imageUrl: "laptop.webp",
      name: "Denver",
      addressLines: ["1455 16th St, Suite 307", "Denver, CO 80202", "USA"],
      mapUrl: "https://maps.google.com?q=Denver",
      phone: "+1 303-446-6920",
    },
  ];

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 py-6 sm:py-8 md:py-10 lg:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-6 xl:gap-8">
        {locations.map((loc, index) => (
          <div key={index} className="flex flex-col items-start">
            {/* Image */}
            <img
              src={loc.imageUrl}
              alt={`${loc.name} Office`}
              className="w-full h-[150px] sm:h-[180px] md:h-[200px] object-cover"
            />

            {/* Name */}
            <h2 className="mt-4 text-lg sm:text-xl font-light">{loc.name}</h2>

            {/* Address */}
            <div className="mt-2 text-xs sm:text-[13px] font-light">
              <p className="uppercase tracking-wide text-xs font-medium mb-1">
                Address
              </p>
              {loc.addressLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {/* View on map */}
            <div className="mt-4">
              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-medium text-black underline hover:text-blue-600 uppercase tracking-wide"
              >
                View on Map ↗
              </a>
            </div>

            {/* Phone */}
            <div className="mt-4 text-xs sm:text-[13px] text-gray-700 font-light">
              <p className="uppercase tracking-wide text-xs font-medium mb-1">
                Phone
              </p>
              <p>{loc.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationCard;
