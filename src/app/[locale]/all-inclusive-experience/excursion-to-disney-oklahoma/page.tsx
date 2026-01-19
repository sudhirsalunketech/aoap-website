import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";

const excursionDisneyData: ExperienceDetailData = {
  id: "excursion-to-disney-oklahoma",

  title: "Excursion to Disney Oklahoma",
  subtitle: "Ride Into 3000+ Acres of Oklahoma's Best Trails",

  description: [
    "Hop aboard our convenient shuttle for a scenic 20-minute ride to Disney, Oklahoma.",
    "This off-road paradise features nearly 3,000 acres of legendary trails and the world's largest multiple-arch dam.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-1.png",
      type: "image",
      alt: "Disney OK trails",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-2.jpeg",
      type: "image",
      alt: "Rugged terrain",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-3.png",
      type: "image",
      alt: "Trail views",
    },
    {
      src: "/images/all-inclusive-experience/excursion-to-disney-4.png",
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
    passengersAge: "12+",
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
    ageRequirement: "Drivers 21+ or permit with guardian. Passengers 12+.",
    hoursOfOperation: "NOON SESSIONS",
  },

  faqItems: [
    {
      question: "What makes Disney, Oklahoma special for off-roading?",
      answer:
        "Disney, Oklahoma is home to the world's largest multiple-arch dam and nearly 3,000 acres of well-known off-road trails. This area is widely recognized for its rugged terrain, scenic views, and extensive trail systems.",
    },
    {
      question: "How do guests get to Disney, Oklahoma?",
      answer:
        "Guests ride a shuttle from AOA Park which takes approximately 20 minutes.",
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
      question: "Is there an additional cost for the Excursion to Disney?",
      answer:
        "No. The Excursion to Disney is included with your stay as part of the all-inclusive experience.",
    },
  ],

  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "All-Inclusive Experience", href: "/all-inclusive-experience" },
    { label: "Excursion to Disney Oklahoma" },
  ],
};

export default function Page() {
  return <ExperienceDetailPage data={excursionDisneyData} />;
}
