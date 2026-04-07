import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";
import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/amenities/racing-clinic"),
  },
};

const racingClinicData: ExperienceDetailData = {
  id: "racing-clinic",

  title: "Racing Clinic",
  subtitle: "Feel the Rush, Own the Track",

  description: [
    "Push your limits on our racetracks, crafted for all skill levels. Whether you're a casual rider or a speed enthusiast, there's a track ready to deliver excitement and fun for everyone. Please note that Racing Clinic excursions are limited to one per day, per booking.",

    "Get ready to master the thrill of professional side-by-side racing at our exclusive Racing Clinic.",
    "Your experience begins with a short certification course, covering vehicle fundamentals, high-speed handling, and safety essentials.",
    "Next, challenge yourself on our Figure 8 and Dragon’s Den tracks, where you’ll perfect throttle control and precision driving.",
    "Finish strong with a competitive short-course race and put your new skills to the test.",
    "Please note that Racing Clinic excursions are limited to one per day, per booking.",
    "Guests with drivers between the ages of 16 and 20 are required to pay a $500 Non-Refundable High-Risk Security Deposit at check-in prior to participation.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-8.webp",
      type: "image",
      alt: "Aerial view of the racing facility",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
      type: "image",
      alt: "Group of off-road vehicles on track",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
      type: "image",
      alt: "UTV jumping over a dirt mound",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
      type: "image",
      alt: "Side-by-side vehicle drifting on dirt",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
      type: "image",
      alt: "Racing clinic instruction on the field",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
      type: "image",
      alt: "Blue Polaris RZR on the track",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-6.webp",
      type: "image",
      alt: "Wide shot of off-road track action",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-7.webp",
      type: "image",
      alt: "Vehicle kicking up dust on a turn",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-9.webp",
      type: "image",
      alt: "Straightaway dirt track from above",
    },
    {
      src: "/images/all-inclusive-experience/racing-clinic/racing-clinic-10.webp",
      type: "image",
      alt: "Vehicles passing the observation tower",
    },
  ],

  highlights: [
    { title: "Race on Professionally Designed Tracks" },
    { title: "Learn How to Handle a SxS" },
    { title: "Professional Instruction & Safety Briefing" },
    { title: "Competitive Short Course Finale" },
  ],

  info: {
    time: "4 Hours",
    sessionTimes: "AM / NOON",
    driversAge: "21+ or Permit with 21+ Guardian",
    vehicle: "1 Polaris RZR SxS included",
    cost: "Included with stay",
    passengersAge: "5+",
  },

  includedWithStay: [
    {
      title: "All-Inclusive Adventure Experience",
      description:
        "Each booking includes one all-inclusive adventure experience per day of your stay.",
    },
  ],

  additionalOpportunities: [
    {
      title: "Dedicated Polaris RZR Side-by-Side",
      description:
        "Enjoy your exclusive experience driving your own Polaris RZR SxS during the Racing Clinic.",
      image: {
        src: "/images/Polaris-rzr.webp",
        type: "image",
        alt: "Polaris RZR",
      },
    },
    {
      title: "White-Glove Concierge Scheduling",
      description:
        "Our concierge team will contact you after booking to ensure your experience is perfectly scheduled.",
      image: {
        src: "/images/24-hrs-support.webp",
        type: "image",
        alt: "Concierge service",
      },
    },
  ],

  rules: {
    ageRequirement:
      "Drivers must be 21+ or hold a valid permit with a 21+ guardian present. Passengers must be 5+.",
    hoursOfOperation: "AM / NOON ACTIVITY",
  },

  faqItems: [
    {
      question: "Is pool access included with my stay?",
      answer: "Yes, pool access is included for all overnight guests.",
    },
    {
      question: "Can day-pass visitors use the pool?",
      answer:
        "No, we do not offer day passes at this time. Pool access is exclusively available to registered resort guests.",
    },
    {
      question: "Do I need prior racing experience?",
      answer:
        "No experience is required. Our clinic is designed for beginners and intermediate drivers.",
    },
    {
      question: "Is safety gear provided?",
      answer: "Yes, all required safety equipment is included.",
    },
  ],

  breadcrumbs: [
    { label: "Home", href: "/" },
    {
      label: "The All-Inclusive Experience",
      href: "/amenities",
    },
    { label: "Racing Clinic" },
  ],
};

const page = () => {
  return (
    <div>
      <ExperienceDetailPage data={racingClinicData} />
    </div>
  );
};

export default page;
