import HeroHeader from "@/components/common/HeroHeader";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import React from "react";

import ParkHours from "./ParkHours";
const HoursOfOperation = () => {
  return (
    <>
      <main>
        {/* headder section */}
        <section>
          <HeroHeader
            bgImage="/images/hours-of-work-bg-imange.png"
            heading="Plan your adventure with ease."
            vectorText="Hours of Operation"
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
          />
        </section>
        {/* content section */}
        <section>
          <ParkHours />
        </section>
        {/* footer section */}
        <section>
          <ScenicFooterBlock />
        </section>
      </main>
    </>
  );
};

export default HoursOfOperation;
