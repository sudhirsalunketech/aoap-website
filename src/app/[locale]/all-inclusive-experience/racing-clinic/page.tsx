import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";
import React from "react";

const racingClinicData: ExperienceDetailData = {
  id: "racing-clinic",

  title: "Racing Clinic",
  subtitle: "Feel the Rush, Own the Track",

  description: [
    "Push your limits on our racetracks, crafted for all skill levels. Whether you’re a casual rider or a speed enthusiast, there’s a track ready to deliver excitement and fun for everyone.",

    "Get ready to master the thrill of professional side-by-side racing at our exclusive Racing Clinic.",
    "Your experience begins with a short certification course, covering vehicle fundamentals, high-speed handling, and safety essentials.",
    "Next, challenge yourself on our Figure 8 and Dragon’s Den tracks, where you’ll perfect throttle control and precision driving.",
    "Finish strong with a competitive short-course race and put your new skills to the test.",
  ],

  mediaItems: [
    {
      src: "/images/Polaris-rzr.png",
      type: "image",
      alt: "Racing track action",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-1.jpg",
      type: "image",
      alt: "Side-by-side drifting",
    },
    {
      src: "/images/all-activities.png",
      type: "image",
      alt: "Professional racing clinic",
    },
    {
      src: "/images/activities-header-bg.png",
      type: "image",
      alt: "Off-road racing course",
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
    passengersAge: "12+",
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
        src: "/images/Polaris-rzr.png",
        type: "image",
        alt: "Polaris RZR",
      },
    },
    {
      title: "White-Glove Concierge Scheduling",
      description:
        "Our concierge team will contact you after booking to ensure your experience is perfectly scheduled.",
      image: {
        src: "/images/24-hrs-support.png",
        type: "image",
        alt: "Concierge service",
      },
    },
  ],

  rules: {
    ageRequirement:
      "Drivers must be 21+ or hold a valid permit with a 21+ guardian present. Passengers must be 12+.",
    hoursOfOperation: "AM / NOON ACTIVITY",
  },

  faqItems: [
    {
      question: "Is pool access included with my stay?",
      answer: "Yes, pool access is included for all overnight guests.",
    },
    {
      question: "Can day-pass visitors use the pool?",
      answer: "Pool access is reserved exclusively for overnight guests.",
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
      href: "/all-inclusive-experience",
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
