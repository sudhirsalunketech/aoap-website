import HeroHeader from "@/components/common/HeroHeader";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import React from "react";

import ParkHours from "./ParkHours";
const HoursOfOperation = () => {
  return (
    <>
      <main>
        {/* headder section */}
        <section>
          <HeroHeaderV2
            bgImage="/images/hours-of-work-bg-imange.png"
            heading="Plan your adventure with ease."
            vectorText="Hours of Operation"
            description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
            stickyShowsNavLinks={false}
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
