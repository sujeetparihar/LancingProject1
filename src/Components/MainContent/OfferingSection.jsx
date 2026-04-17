import React from "react";

const offerings = [
  {
    title: "Customer Strategy",
    description: "Reshape unprecedented challenges into strategic wins",
    link: "/customerstrategy",
  },
  {
    title: "Advertising",
    description:
      "Activate your customers to build your brand and drive acquisition, retention, and loyalty",
    link: "/advertising",
  },
  {
    title: "Marketing",
    description:
      "Combine creativity, design, data, and technology to help marketers compete in modern ways",
    link: "/Marketing",
  },
  {
    title: "Digital Commerce",
    description: "Enable omnichannel B2B and B2C e-commerce solutions",
    link: "/digital",
  },
  {
    title: "Sales",
    description:
      "Build next-generation sales teams and capabilities to increase effectiveness",
    link: "/sales",
  },
  {
    title: "Service",
    description: "Optimize service experiences to drive customer loyalty",
    link: "/service",
  },
  {
    title: "Digital Product",
    description:
      "Engineer design-led experiences to connect across the enterprise",
    link: "/digitalproduct",
  },
];

const OfferingSection = () => {
  return (
    <section
      className="relative h-[50vh] bg-white overflow-hidden lg:m-20
    "
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/content/dam/digital/resource/background-animations/frames-v2/create-great/desktop/SUBL_00015.jpg"
          alt="bg"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Scroll Area: column on mobile, row on larger */}
      <div className="h-full flex flex-col sm:flex-row items-center sm:items-stretch overflow-y-auto sm:overflow-x-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 space-y-4 sm:space-y-0 sm:space-x-6 md:space-x-8">
        {offerings.map((item, index) => (
          <div
            key={index}
            className="relative h-[200px] sm:h-[220px] md:h-[240px] lg:h-[252px] w-full sm:w-[270px] md:w-[285px] lg:w-[300px] bg-white/90 rounded-lg p-4 sm:p-5 md:p-6 flex-shrink-0 flex flex-col justify-between"
          >
            <div>
              <h4 className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[30px] font-light mb-2">
                {item.title}
              </h4>
              <p className="text-[14px] sm:text-[16px] md:text-[17px] lg:text-[18px] font-light">
                {item.description}
              </p>
            </div>

            <a
              href={item.link}
              className="absolute bottom-0 left-0 inline-flex items-center gap-2 bg-black text-white text-[12px] sm:text-[13px] md:text-[14px] px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 rounded-full uppercase"
            >
              Discover <span className="text-sm">→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OfferingSection;
