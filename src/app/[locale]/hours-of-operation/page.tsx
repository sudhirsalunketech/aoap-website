import HeroHeader from "@/components/common/HeroHeader";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import React, { Suspense } from "react";

import ParkHours from "./ParkHours";
const HoursOfOperation = () => {
  return (
    <Suspense>
      <main>
        {/* headder section */}
        <section>
          <HeroHeaderV2
            bgImage="/images/hours-of-work-bg-imange.png"
            heading="Plan your adventure with ease."
            vectorText="Hours of Operation"
            description="To ensure the best experience for our guests, our operating hours vary seasonally and by amenity. From general park access to specific pool and dining times, find all the information you need right here to coordinate your stay and ensure you don't miss a thing."
            stickyShowsNavLinks={false}
          />
        </section>
        {/* content section */}
        <section className="max-w-[68rem] mx-auto">
          <ParkHours />
        </section>
        {/* footer section */}
        <section>
          <ScenicFooterBlock />
        </section>
      </main>
    </Suspense>
  );
};

export default HoursOfOperation;
