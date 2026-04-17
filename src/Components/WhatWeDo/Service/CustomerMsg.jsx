import React from "react";

const CustomerMsg = () => {
  const heading =
    "Customers are demonstrating new behaviors and preferences—like the desire for always-on, instant-access, self-service options. Leading organizations are making deliberate and intentional efforts to deliver an elevated service experience to meet these growing demands.";
  const supportHeading = "How we can help";
  const subheading =
    "Customers today expect intuitive and connected service experiences, and they’re loyal to brands that deliver. We help your organization provide the high-quality service experiences your customers and employees expect.";

  return (
    <div className="w-full px-4 sm:px-8 md:px-16 lg:px-32 xl:px-48 py-12 bg-white text-gray-900">
      {/* Main Heading Section */}
      <div className="">
        <h1 className="text-[40px] sm:text-3xl md:text-4xl lg:text-5xl font-light ">
          {heading}
        </h1>
      </div>

      {/* Supporting Info Section */}
      <div className="mt-16">
        <h2 className="text-[40px] sm:text-2xl md:text-3xl font-normal mb-2">
          {supportHeading}
        </h2>
        <p className="mt-4 text-[16px] sm:text-xl md:text-2xl font-light ">
          {subheading}
        </p>
      </div>
    </div>
  );
};

export default CustomerMsg;
