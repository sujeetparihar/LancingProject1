import React from "react";

const WorkInfo = ({ homeData }) => {
  let { title, para } = homeData;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-20 my-10 ml-16">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="text-[42px] sm:text-[72px] md:text-[110px] lg:text-[156px] font-light px-2 sm:px-4 lg:px-0">
          {title}
        </h1>
        <p className="text-[18px] sm:text-[24px] md:text-[32px] lg:text-[40px] font-extralight leading-[1.1] px-2 sm:px-4 lg:px-0 mt-4 ">
          {para}
        </p>
      </div>
    </div>
  );
};

export default WorkInfo;
