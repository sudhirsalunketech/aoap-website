import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";

const guidedNightRideData: ExperienceDetailData = {
  id: "guided-night-ride",

  title: "Guided Night Ride",
  subtitle: "Ride Into Adventure at Night",

  description: [
    "Experience the thrill of riding UTV trails under the stars.",
    "Perfect for beginners and experienced riders seeking nighttime excitement.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/guided-night-rides-1.png",
      type: "image",
      alt: "Night ride",
    },
    {
      src: "/images/all-inclusive-experience/guided-night-rides-2.png",
      type: "image",
      alt: "Trail at night",
    },
    {
      src: "/images/all-inclusive-experience/guided-night-rides-3.png",
      type: "image",
      alt: "UTV experience",
    },
  ],

  highlights: [
    { title: "Nighttime Off-Roading" },
    { title: "Expert Trail Guides" },
  ],

  info: {
    time: "2-3 Hours",
    sessionTimes: "PM",
    driversAge: "21+ or Permit with 21+ Guardian",
    vehicle: "1 Polaris RZR SxS included",
    cost: "Included with stay",
    passengersAge: "6+",
  },

  includedWithStay: [
    {
      title: "All-Inclusive Adventure Experience",
      description: "Included once per day during your stay.",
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
    ageRequirement: "Drivers 21+. Passengers 6+.",
    hoursOfOperation: "PM SESSIONS",
  },

  faqItems: [
    {
      question: "What are the Guided Night Rides?",
      answer:
        "Guided off-road UTV adventures at night, where guests explore the park's trails after dark with a guide.",
    },
    {
      question: "What time are Guided Night Rides offered?",
      answer:
        "Guided Night Rides are offered during PM session times, depending on availability.",
    },

    {
      question: "Who can drive during a Guided Night Ride?",
      answer:
        "Drivers must be 21 years or older, or have a driver's permit with a 21+ guardian present.",
    },

    {
      question: "What is the minimum age for passengers?",
      answer:
        "Passengers must be 6 years or older.Booster seats are available for younger passengers who need them..",
    },
    {
      question: "Is a vehicle included in the Guided Night Ride?",
      answer:
        "Yes. Each booking includes access to one Polaris RZR SxS during your scheduled Guided Night Ride.",
    },
    {
      question: "Is the Guided Night Ride included with my stay?",
      answer:
        "Yes. One all-inclusive adventure experience per day of your stay is included, and Guided Night Rides are part of that experience.",
    },
    {
      question: "How do I reserve my Guided Night Ride?",
      answer:
        "After booking your stay, our personal Concierge Team will contact you to reserve your Guided Night Ride time and ensure your spot is guaranteed during your visit.",
    },
    {
      question: "Can I book more than one Guided Night Ride in a day?",
      answer:
        "Based on availability, guests may reserve a second or even third adventure experience on the same day. Additional experiences are first-come, first-served and subject to availability.",
    },
    {
      question: "What does the Guided Night Ride experience feel like?",
      answer:
        "Guests can expect a guided nighttime ride featuring winding trails, varied terrain, and natural creek areas, designed to deliver excitement and memorable off-road experiences after dark.",
    },
    {
      question: "Is there an additional cost for Guided Night Rides?",
      answer:
        "No. Guided Night Rides are included with your stay as part of the all-inclusive experience.",
    },
  ],
};
export default function Page() {
  return <ExperienceDetailPage data={guidedNightRideData} />;
}
