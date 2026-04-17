import React from "react";

const InfoPara = () => {
  const supportHeading = "Make an impact in every corner of the market";
  const subheading =
    "At Deloitte Digital, we know the challenges and opportunities inherent in your industry. Our teams draw on extensive industry experience to deliver data-driven, end-to-end business transformations tailored to your needs and the needs of your customers.";

  return (
    <div className="w-full px-4 sm:px-8 md:px-16 lg:px-32 xl:px-48 py-12 bg-white text-gray-900">
      {/* Main Heading Section */}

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

export default InfoPara;
