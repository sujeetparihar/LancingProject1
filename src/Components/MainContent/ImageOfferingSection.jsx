import React, { useRef, useState, useEffect } from "react";

const offerings = [
  {
    title: "Customer Strategy",
    description: "Reshape unprecedented challenges into strategic wins",
    link: "/customerStrategy",
    image: "newyork.webp",
  },
  {
    title: "Advertising",
    description:
      "Activate your customers to build your brand and drive acquisition, retention, and loyalty",
    link: "/advertising",
    image: "newyork.webp",
  },
  {
    title: "Marketing",
    description:
      "Combine creativity, design, data, and technology to help marketers compete in modern ways",
    link: "/marketing",
    image: "laptop.webp",
  },
  {
    title: "Digital Commerce",
    description: "Enable omnichannel B2B and B2C e-commerce solutions",
    link: "/Digital",
    image: "crane.webp",
  },
  {
    title: "Sales",
    description:
      "Build next-generation sales teams and capabilities to increase effectiveness",
    link: "/sales",
    image: "newyork.webp",
  },
  {
    title: "Service",
    description: "Optimize service experiences to drive customer loyalty",
    link: "/service",
    image: "newyork.webp",
  },
  {
    title: "Digital Product",
    description:
      "Engineer design-led experiences to connect across the enterprise",
    link: "/digitaproduct",
    image: "newyork.webp",
  },
];

const ImageCard = ({ item, isActive }) => {
  return (
    <div className="w-full sm:min-w-[480px] md:min-w-[640px] max-w-[640px] bg-white/90 rounded-lg">
      <div className="relative w-full">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-auto object-cover mb-4"
        />
      </div>
      <div className="px-4">
        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
        <p className="text-sm font-light mb-4">{item.description}</p>
      </div>
    </div>
  );
};

const ImageOfferingSection = () => {
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(index);
          }
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0.6,
        }
      );
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer, i) => {
        if (observer && cardRefs.current[i])
          observer.unobserve(cardRefs.current[i]);
      });
    };
  }, []);

  return (
    <section className="relative w-full bg-white mb-20 ">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/content/dam/digital/resource/background-animations/frames-v2/create-great/desktop/SUBL_00015.jpg"
          alt="bg"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <div className="pt-20 pb-10 px-6 ml-4 sm:ml-15 md:ml-30 top-0 bg-white/70 z-10 lg:ml-35 ">
        <h1 className="text-4xl font-bold mb-4">{offerings.heading}</h1>
        <p className="text-lg font-light">{offerings.Para}</p>
      </div>

      {/* Scrollable Offerings */}
      <div className="sticky  top-2 h-auto sm:h-[60vh] overflow-x-auto overflow-y-hidden pl-[4vw] sm:pl-[6vw] md:pl-[10vw]">
        <div className="flex flex-col items-center sm:flex-row gap-6 sm:gap-9 md:gap-12 sm:w-[calc(640px_*_7_+_48px_*_6)]">
          {offerings.map((item, index) => (
            <div key={index} ref={(el) => (cardRefs.current[index] = el)}>
              <ImageCard item={item} isActive={activeIndex === index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageOfferingSection;
