import React from "react";

const logos = [
  {
    img: "adobe.png",
    alt: "Adobe",
    link: "/us/en/alliances/adobe.html",
  },
  {
    img: "Salesforce.png",
    alt: "Salesforce",
    link: "/us/en/alliances/Salesforce.html",
  },
  {
    img: "SAP.png",
    alt: "SAP",
    link: "/us/en/alliances/sapcustomerexperience.html",
  },
  {
    img: "google-1.png",
    alt: "Google",
    link: "/us/en/alliances/googlemarketingplatform.html",
  },
  {
    img: "Shopify.png",
    alt: "Shopify",
    link: "/us/en/alliances/shopify.html",
  },
  {
    img: "AWS.png",
    alt: "AWS",
    link: "https://www.deloitte.com/us/en/alliances/aws.html",
  },
  {
    img: "IBM.png",
    alt: "IBM",
    link: "/us/en/alliances/IBM.html",
  },
];

const infiniteLogos = [...logos, ...logos, ...logos];

const ClientMarquee = () => {
  return (
    <section className="w-full bg-white py-10 sm:py-16 md:py-20">
      <div className="overflow-y-auto sm:overflow-x-auto sm:overflow-y-hidden px-4 sm:px-8 md:px-10 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 w-full sm:w-max">
          {infiniteLogos.map((logo, index) => (
            <div
              key={index}
              className="w-full sm:w-38 md:w-44 lg:w-56 flex justify-center items-center transition-transform duration-300 hover:scale-110"
            >
              <a href={logo.link} target="_self">
                <img
                  src={logo.img}
                  alt={logo.alt}
                  loading="lazy"
                  className="h-18 sm:h-22 md:h-24 lg:h-28 object-contain"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientMarquee;
