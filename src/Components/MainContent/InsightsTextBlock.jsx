import React from "react";
import { Link } from "react-router-dom"; // optional, remove if not using routing

const InsightsTextBlock = () => {
  return (
    <div
      className="text-v2 text-v2-homepage-default cmp-text 
      mobile:mb-96 desktop:mb-192 
      aem-GridColumn--default--none 
      aem-GridColumn--phone--none 
      aem-GridColumn--tablet--5 
      aem-GridColumn--phone--6 
      aem-GridColumn--tablet--none 
      aem-GridColumn 
      aem-GridColumn--offset--phone--1 
      aem-GridColumn--default--8 
      aem-GridColumn--offset--default--1 
      aem-GridColumn--offset--tablet--1"
    >
      <div id="text-v2-ff4abbd" data-component="text" className="ml-50">
        <div className="cmp-text">
          <h4>
            <span className="desktop:text-desktop-h4 mobile:text-mobile-h4 font-light">
              Perfect partnering makes magic.
            </span>
          </h4>
          <h4 className="mt-6">
            <span className="desktop:text-desktop-h5 text-mobile-h3 font-light">
              <b>
                <a
                  href="/us/en/insights.html"
                  className="underline hover:text-gray-700 transition"
                >
                  EXPLORE OUR WORK
                </a>
              </b>
            </span>
          </h4>
        </div>
      </div>
    </div>
  );
};

export default InsightsTextBlock;
