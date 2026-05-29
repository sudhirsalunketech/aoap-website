import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";
import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/amenities/guided-trail-rides"),
  },
};
const guidedTrailRidesData: ExperienceDetailData = {
  id: "guided-trail-rides",

  title: "Guided Trail Rides",
  subtitle: "Discover Nature's Hidden Treasures",

  description: [
    "Wander along scenic trails with our trail guide that lead to peaceful creeks and crystal-clear springs. Whether you're seeking a quiet moment of reflection or an adventurous splash, these natural gems offer the perfect escape into nature's beauty.",
    "Follow scenic trails that wind through creeks and springs.",
    "A perfect balance of relaxation and adventure.",
    "Guests with drivers between the ages of 16 and 20 are required to pay a $500 Non-Refundable High-Risk Security Deposit at check-in prior to participation.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-1.webp",
      type: "image",
      alt: "Nature trails",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-2.webp",
      type: "image",
      alt: "Trail adventure",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-3.webp",
      type: "image",
      alt: "Spring views",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-4.webp",
      type: "image",
      alt: "Nature trails",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-5.webp",
      type: "image",
      alt: "Trail adventure",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-6.webp",
      type: "image",
      alt: "Spring views",
    },
  ],

  highlights: [
    { title: "Creeks & Springs" },
    { title: "Scenic Guided Routes" },
  ],

  info: {
    time: "2-3 Hours",
    sessionTimes: "AM / NOON",
    driversAge: "Valid Driver's License Required",
    vehicle: "1 Polaris RZR SxS",
    cost: "Included with stay",
    passengersAge: "5+",
  },

  includedWithStay: [
    {
      title: "All-Inclusive Adventure Experience",
      description: "Included daily during your stay.",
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
    ageRequirement: "Drivers 21+. Passengers 5+.",
    hoursOfOperation: "AM / NOON SESSIONS",
  },

  faqItems: [
    {
      question: "What are Guided Trail Rides?",
      answer:
        "Guided Trail Rides are scenic off-road excursions led by a trail guide, taking guests through peaceful creeks, crystal-clear springs, and natural landscapes around the park.",
    },
    {
      question: "How long is a Guided Trail Ride?",
      answer: "Each Guided Trail Ride lasts approximately 2–3 hours.",
    },
    {
      question: "What time are Guided Trail Rides offered?",
      answer:
        "Guided Trail Rides are offered during AM and NOON session times, depending on availability.",
    },
    {
      question: "Who can drive during a Guided Trail Ride?",
      answer:
        "Drivers must be 21 years or older, or have a driver's permit with a 21+ guardian present.\n \n Because our standard insurance policy excludes drivers under the age of 21, a $500 Non-Refundable High-Risk Fee applies per cabin/group utilizing a minor driver. This fee is required at check-in and must be paid before the rider may drive — no exceptions.\n \n This surcharge functions as a self-insurance mechanism. Without it, an uninsured minor driver would be personally liable for up to $30,000 in the event of an incident. By paying the High-Risk Surcharge, your group's liability exposure is significantly reduced — typically to $1,500 or the applicable deductible — while still allowing riders ages 16–20 to enjoy the full AOAP Racing Clinic experience. This fee is non-refundable under any circumstances. Guests must be at least 16 years old to operate a vehicle. All drivers must present a valid driver's license or learner's permit prior to participating.",
    },
    {
      question: "What is the minimum age for passengers?",
      answer:
        "Passengers must be 5 years or older. Booster seats are available for younger passengers who need them.",
    },
    {
      question: "Is a vehicle included in the Guided Trail Ride?",
      answer:
        "Yes. Each booking includes access to one Polaris RZR SxS during your scheduled Guided Trail Ride.",
    },
    {
      question: "Is the Guided Trail Ride included with my stay?",
      answer:
        "Yes. One all-inclusive adventure experience per day of your stay is included, and Guided Trail Rides are part of that experience.",
    },
    {
      question: "How do I reserve my Guided Trail Ride?",
      answer:
        "After booking your stay, our personal Concierge Team will contact you to reserve your Guided Trail Ride time and ensure your spot is guaranteed during your visit.",
    },
    {
      question: "Can I book more than one Guided Trail Ride in a day?",
      answer:
        "Based on availability, guests may reserve a second or even third adventure experience on the same day on a first-come, first-served basis.",
    },
    {
      question: "What does the Guided Trail Ride experience feel like?",
      answer:
        "Guests can expect a guided ride through scenic trails, combining peaceful moments in nature with light adventure.",
    },
    {
      question: "Is there an additional cost for Guided Trail Rides?",
      answer:
        "No. Guided Trail Rides are included with your stay as part of the all-inclusive experience.",
    },
    {
      question: "Is Valid driver's license required?",
      answer:
        "Yes, All drivers must present a valid driver's license prior to participating.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    {
      label: "The All-Inclusive Experience",
      href: "/amenities",
    },
    { label: "Guided Trail Rides" },
  ],
};

const page = () => {
  return (
    <div>
      <ExperienceDetailPage data={guidedTrailRidesData} />
    </div>
  );
};

export default page;
