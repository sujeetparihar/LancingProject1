import React from "react";

const OfficeShowcase = () => {
  const data = {
    heading: "Explore Our Workspace",
    paragraph:
      "Step into an environment that inspires creativity and collaboration. Our offices are designed to foster innovation through open spaces, modern technology, and a culture of togetherness.",
    image: "/laptop.webp", // Place your image inside public/images or use an external URL
  };

  return (
    <section className="w-full px-4 md:px-10 lg:px-20 py-12 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        <div className="w-full">
          <img
            src={data.image}
            alt="Office Interior"
            className="w-full h-auto object-cover "
          />
        </div>
      </div>
    </section>
  );
};

export default OfficeShowcase;
