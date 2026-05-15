import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";

const excursionDisneyData: ExperienceDetailData = {
  id: "excursion-to-disney-oklahoma",

  title: "Excursion to Disney Oklahoma",
  subtitle: "Ride Into 3000+ Acres of Oklahoma's Best Trails",

  // descriptionLeadBold: "(Begins May 1st, 2026)",

  description: [
    "Hop aboard our convenient shuttle for a scenic 20-minute ride to Disney,Oklahoma, a town world-renowned for off-roading adventures.",
    "Home to the world\u0027s largest multiple-arch dam and surrounded by nearly 3,000 acres of legendary trails, Disney offers an unforgettable off-road experience. From rugged terrain to breathtaking views, this adventure is one guests can\u0027t help but want to experience again.",
    "This off-road paradise features nearly 3,000 acres of legendary trails and the world's largest multiple-arch dam.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-5.webp",
      type: "image",
      alt: "Disney OK trails",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-6.webp",
      type: "image",
      alt: "Disney OK trails",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-7.webp",
      type: "image",
      alt: "Disney OK trails",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-1.webp",
      type: "image",
      alt: "Disney OK trails",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-2.webp",
      type: "image",
      alt: "Rugged terrain",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-3.webp",
      type: "image",
      alt: "Trail views",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-4.webp",
      type: "image",
      alt: "Arch dam",
    },
  ],

  highlights: [
    {
      title: "3000+ Acres of Trails",
      description: "Explore world-famous off-road terrain.",
    },
    {
      title: "Scenic Shuttle Ride",
      description: "Relax with transportation included.",
    },
  ],

  info: {
    time: "5-6 Hours",
    sessionTimes: "NOON",
    driversAge: "21+ or Permit with 21+ Guardian",
    vehicle: "1 Polaris RZR SxS included",
    cost: "Included with stay",
    passengersAge: "5+",
  },

  includedWithStay: [
    {
      title: "All-Inclusive Adventure Experience",
      description: "One adventure experience per day of your stay.",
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
    ageRequirement: "Drivers 21+ or permit with guardian. Passengers 5+.",
    hoursOfOperation: "NOON SESSIONS",
  },

  faqItems: [
    {
      question: "What is the Excursion to Disney, Oklahoma?",
      answer:
        "The Excursion to Disney, Oklahoma is a guided off-road adventure that takes guests from AOA Park to the town of Disney, Oklahoma, a destination known worldwide for off-roading and trail riding.",
    },
    {
      question: "How long is the Excursion to Disney?",
      answer:
        "The excursion lasts approximately 5-6 hours, making it a longer, immersive off-road experience.",
    },
    {
      question: "What time is the Excursion to Disney offered?",
      answer:
        "The Excursion to Disney is offered during NOON session times, depending on availability.",
    },
    {
      question: "How do guests get to Disney, Oklahoma?",
      answer:
        "Guests ride a shuttle from AOA Park to Disney, Oklahoma. The shuttle ride takes approximately 20 minutes.",
    },
    {
      question: "What makes Disney, Oklahoma special for off-roading?",
      answer:
        "Disney, Oklahoma is home to the world's largest multiple-arch dam and nearly 3,000 acres of well-known off-road trails.",
    },
    {
      question: "Who can drive during the Excursion to Disney?",
      answer:
        "Drivers must be 21 years or older, or have a driver's permit with a 21+ guardian present.\n \n Because our standard insurance policy excludes drivers under the age of 21, a $500 Non-Refundable High-Risk Fee applies per cabin/group utilizing a minor driver. This fee is required at check-in and must be paid before the rider may drive — no exceptions.\n \n This surcharge functions as a self-insurance mechanism. Without it, an uninsured minor driver would be personally liable for up to $30,000 in the event of an incident. By paying the High-Risk Surcharge, your group's liability exposure is significantly reduced — typically to $1,500 or the applicable deductible — while still allowing riders ages 16–20 to enjoy the full AOAP Racing Clinic experience. This fee is non-refundable under any circumstances. Guests must be at least 16 years old to operate a vehicle. All drivers must present a valid driver's license or learner's permit prior to participating.",
    },
    {
      question: "What is the minimum age for passengers?",
      answer:
        "Passengers must be 5+ years or older. Booster seats are available for those who need them.",
    },
    {
      question: "Is a vehicle included in the Excursion to Disney?",
      answer:
        "Yes. Each booking includes access to one Polaris RZR SxS during your scheduled excursion.",
    },
    {
      question: "Is the Excursion to Disney included with my stay?",
      answer:
        "Yes. One all-inclusive adventure experience per day of your stay is included, and the Excursion to Disney is part of that experience.",
    },
    {
      question: "How do I reserve the Excursion to Disney?",
      answer:
        "After booking your stay, our personal Concierge Team will contact you to reserve your excursion time and ensure your spot is guaranteed during your visit.",
    },
    {
      question: "Can I book more than one adventure experience in a day?",
      answer:
        "Based on availability, guests may reserve a second or even third adventure experience on the same day on a first-come, first-served basis.",
    },
    {
      question: "Is there an additional cost for the Excursion to Disney?",
      answer:
        "No. The Excursion to Disney is included with your stay as part of the all-inclusive experience.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "All-Inclusive Experience", href: "/amenities" },
    { label: "Excursion to Disney Oklahoma" },
  ],
};

export default function Page() {
  return <ExperienceDetailPage data={excursionDisneyData} />;
}
