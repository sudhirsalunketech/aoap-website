import type { Metadata } from "next";
import React from "react";

import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";

import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import { racingClinicData } from "@/lib/constants/racingClinic";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/amenities/racing-clinic"),
  },
};

const page = () => {
  return (
    <div>
      <ExperienceDetailPage data={racingClinicData} />
    </div>
  );
};

export default page;
