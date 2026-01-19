import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";
import React from "react";
const guidedTrailRidesData: ExperienceDetailData = {
  id: "guided-trail-rides",

  title: "Guided Trail Rides",
  subtitle: "Discover Nature's Hidden Treasures",

  description: [
    "Follow scenic trails that wind through creeks and springs.",
    "A perfect balance of relaxation and adventure.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-1.jpg",
      type: "image",
      alt: "Nature trails",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-2.jpeg",
      type: "image",
      alt: "Trail adventure",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-3.png",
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
    driversAge: "21+ or Permit with 21+ Guardian",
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
    ageRequirement: "Drivers 21+. Passengers 5+.",
    hoursOfOperation: "AM / NOON SESSIONS",
  },

  faqItems: [
    {
      question: "What are Guided Trail Rides?",
      answer:
        "Scenic off-road excursions led by a trail guide through peaceful creeks and natural landscapes.",
    },
    {
      question: "Is it included with my stay?",
      answer:
        "Yes. One all-inclusive adventure experience per day of your stay is included, and Guided Trail Rides are part of that experience.",
    },
    {
      question: "How do I reserve my Guided Trail Ride?",
      answer:
        "After booking your stay, our personal Concierge Team will contact you to reserve your Guided Trail Ride time and ensure your spot is guaranteed during your visit.",
    },
    {
      question: "Is there an additional cost for Guided Trail Rides?",
      answer:
        "No. Guided Trail Rides are included with your stay as part of the all-inclusive experience.",
    },
    {
      question: "What does the Guided Trail Ride experience feel like?",
      answer:
        "Guests can expect a guided ride through scenic trails, combining peaceful moments in nature with light adventure, making it a great option for both relaxed exploration and memorable off-road experiences.",
    },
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
