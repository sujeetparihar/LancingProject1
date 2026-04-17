import React from "react";

const MetaInfo = () => {
  return (
    <div className="ml-4 sm:ml-8 md:ml-20 lg:ml-40 mt-6 sm:mt-8 md:mt-12 lg:mt-15 p-3 sm:p-4 md:p-5 pr-4 sm:pr-8 md:pr-20 lg:pr-40 text-[30px]">
      <div className="flex-col">
        <h1 className="font-semibold italic font-sans">
          This is heading zone
        </h1>
        <p className="font-light">
          We're looking for people who can connect the greatest minds in the
          business with technology to enable the greatest ideas.{" "}
        </p>
        <div className="leading-20 font-light italic">
          <p>And create impact our clients couldn't make anywhere else</p>
          <p>So, let's connect, and then connect.</p>
        </div>
      </div>
    </div>
  );
};

export default MetaInfo;