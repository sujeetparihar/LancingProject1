import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const offerings = [
  {
    title: "Customer Strategy",
    description: "Reshape unprecedented challenges into strategic wins",
    link: "#",
  },
  {
    title: "Advertising",
    description:
      "Activate your customers to build your brand and drive acquisition, retention, and loyalty",
    link: "#",
  },
  {
    title: "Marketing",
    description:
      "Combine creativity, design, data, and technology to help marketers compete in modern ways",
    link: "#",
  },
  {
    title: "Digital Commerce",
    description: "Enable omnichannel B2B and B2C e-commerce solutions",
    link: "#",
  },
  {
    title: "Sales",
    description:
      "Build next-generation sales teams and capabilities to increase effectiveness",
    link: "#",
  },
  {
    title: "Service",
    description: "Optimize service experiences to drive customer loyalty",
    link: "#",
  },
  {
    title: "Digital Product",
    description:
      "Engineer design-led experiences to connect across the enterprise",
    link: "#",
  },
];

const OfferingSectionTh = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(offerings.length - 1) * 150}px`] // scroll length based on number of items
  );

  return (
    <section ref={ref} className="relative w-full h-[300vh] bg-white mt-30">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/content/dam/digital/resource/background-animations/frames-v2/create-great/desktop/SUBL_00015.jpg"
          alt="bg"
          className="w-full h-full object-cover"
        />
      </div>


      {/* Scrollable Cards */}
      <div className="sticky top-32 h-[80vh] overflow-hidden pl-40">
        <motion.div style={{ x }} className="flex gap-8 w-max px-6 ">
          {offerings.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="relative h-[252px] w-[300px] bg-white/90 rounded-lg  flex flex-col justify-between"
            >
              {/* Title and Description */}
              <div>
                <h4 className="text-[30px] font-light mb-2">{item.title}</h4>
                <p className="text-[18px] font-light">{item.description}</p>
              </div>

              {/* Explore Button at Bottom-Left */}
              <a
                href={item.link}
                className="absolute bottom-0 left-0 inline-flex items-center gap-2 bg-black text-white text-[14px] px-15 py-4 rounded-full text-xs uppercase"
              >
                Discover <span className="text-sm">→</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OfferingSectionTh;
