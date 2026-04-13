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
    "Push your limits on our racetracks, crafted for all skill levels. Whether you’re a casual rider or a speed enthusiast, there’s a track ready to deliver excitement and fun for everyone.",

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
      question: "How long is the Racing Clinic?",
      answer:
        "The Racing Clinic is a 2-hour experience. This includes your safety orientation and instruction, time behind the wheel, and any guided coaching on the course.",
    },
    {
      question: "How many times can I do the Racing Clinic during my stay?",
      answer:
        "Guests are guaranteed one Racing Clinic excursion per day. Additional sessions may be available based on scheduling and availability — ask our Concierge Team when you check in.",
    },
    {
      question: "Can I bring my own side-by-side or UTV?",
      answer:
        "No. All participants use AOAP's purpose-equipped vehicles to ensure consistent safety standards for every guest on the course.",
    },
    {
      question: "Is insurance required? Am I covered?",
      answer: `All guests participating in the Racing Clinic are covered under AOAP's liability policy. A waiver must be signed prior to participation.

**Riders Ages 16–20:** Because our standard insurance policy excludes drivers under the age of 21, a $500 Non-Refundable High-Risk Fee applies per cabin/group utilizing a minor driver. This fee is required at check-in and must be paid before the rider may drive — no exceptions.

This surcharge functions as a self-insurance mechanism. Without it, an uninsured minor driver would be personally liable for up to $30,000 in the event of an incident. By paying the High-Risk Surcharge, your group's liability exposure is significantly reduced — typically to $1,500 or the applicable deductible — while still allowing riders ages 16–20 to enjoy the full AOAP Racing Clinic experience. **This fee is non-refundable under any circumstances.** Guests must be at least 16 years old to operate a vehicle. All drivers must present a valid driver's license or learner's permit prior to participating.`,
    },
    {
      question: "Do I need prior racing or off-road driving experience?",
      answer:
        "No experience necessary. The Racing Clinic is designed for all skill levels, from first-timers to experienced drivers. Our instructors walk every participant through proper technique before you ever hit the course.",
    },
    {
      question: "Is there a minimum age requirement?",
      answer:
        "Participants must be at least 16 years old and hold a valid driver's license. Guests ages 2-15 may participate as a passenger with a participating adult.",
    },
    {
      question: "Is a valid driver's license required?",
      answer:
        "Yes. All drivers must present a valid driver's license prior to participating.",
    },
    {
      question: "What should I wear?",
      answer:
        "Closed-toe shoes are required. We recommend comfortable, athletic clothing you don't mind getting dirty. All safety gear — including helmets — is provided by AOAP.",
    },
    {
      question: "Is the Racing Clinic included in my all-inclusive package?",
      answer:
        "Yes. The Racing Clinic is included as part of your all-inclusive stay at America's Outdoor Adventure Park — no additional fees, no hidden costs.",
    },
    {
      question: "How many people can participate in a single session?",
      answer:
        "Slots are first-come, first-served — we recommend signing up at The Lodge upon arrival to secure your preferred time.",
    },
    {
      question: "What happens if it rains or weather is bad?",
      answer:
        "Safety is our first priority. Sessions may be modified or rescheduled due to severe weather. Our team will notify affected guests and work to find an alternative time during your stay.",
    },
    {
      question: "Are spectators allowed to watch?",
      answer:
        "Yes. Spectators are welcome to watch from designated viewing areas along the course.",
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
