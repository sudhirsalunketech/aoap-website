import ExperienceDetailPage from "@/components/all-inclusive-experience/ExperienceDetailsPage";
import { ExperienceDetailData } from "@/lib/constants/ExperienceDetailTypes";

const guidedNightRideData: ExperienceDetailData = {
  id: "guided-night-ride",

  title: "Guided Night Ride",
  subtitle: "Ride Into Adventure at Night",

  description: [
    "Venture into the unknown on our nighttime UTV trails, where darkness heightens every sound, shadow, and turn. With limited visibility and pure adrenaline, this after-dark ride delivers a thrilling experience for both first-timers and seasoned riders alike.",
    "Experience the thrill of riding UTV trails under the stars.",
    "Perfect for beginners and experienced riders seeking nighttime excitement.",
    "Guests with drivers between the ages of 16 and 20 are required to pay a $500 Non-Refundable High-Risk Security Deposit at check-in prior to participation.",
  ],

  mediaItems: [
    {
      src: "/images/all-inclusive-experience/guided-night-rides-1.webp",
      type: "image",
      alt: "Night ride",
    },
    {
      src: "/images/all-inclusive-experience/guided-night-rides-2.webp",
      type: "image",
      alt: "Trail at night",
    },
    {
      src: "/images/all-inclusive-experience/guided-night-rides-3.webp",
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
    driversAge: "Valid Driver's License Required",
    vehicle: "1 Polaris RZR SxS included",
    cost: "Included with stay",
    passengersAge: "5+",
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
        "Enjoy your exclusive experience driving your own Polaris RZR SxS during the Guided Night Ride.",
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
    hoursOfOperation: "PM SESSIONS",
  },

  faqItems: [
    {
      question: "What are the Guided Night Rides?",
      answer:
        "Guided Night Rides are guided off-road UTV adventures at night, where guests explore the park's trails after dark with a guide, experiencing winding paths, natural creeks, and varied terrain in a nighttime setting.",
    },
    {
      question: "How long is a Guided Night Ride?",
      answer: "Each Guided Night Ride lasts approximately 2-3 hours.",
    },
    {
      question: "What time are Guided Night Rides offered?",
      answer:
        "Guided Night Rides are offered during PM session times, depending on availability.",
    },
    {
      question: "Who can drive during a Guided Night Ride?",
      answer:
        "Drivers must be 21 years or older, or have a driver's permit with a 21+ guardian present.\n \n Because our standard insurance policy excludes drivers under the age of 21, a $500 Non-Refundable High-Risk Fee applies per cabin/group utilizing a minor driver. This fee is required at check-in and must be paid before the rider may drive — no exceptions.\n \n This surcharge functions as a self-insurance mechanism. Without it, an uninsured minor driver would be personally liable for up to $30,000 in the event of an incident. By paying the High-Risk Surcharge, your group's liability exposure is significantly reduced — typically to $1,500 or the applicable deductible — while still allowing riders ages 16-20 to enjoy the full AOAP Racing Clinic experience. This fee is non-refundable under any circumstances. Guests must be at least 16 years old to operate a vehicle. All drivers must present a valid driver's license or learner's permit prior to participating.",
    },
    {
      question: "What is the minimum age for passengers?",
      answer:
        "Passengers must be 5 years or older. Booster seats are available for younger passengers who need them.",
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
        "Based on availability, guests may reserve a second or even third adventure experience on the same day on a first-come, first-served basis.",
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
    {
      question: "What is included with the Guided Night Ride booking?",
      answer:
        "Each Guided Night Ride booking includes a guided nighttime trail riding experience, a Polaris RZR vehicle for your group, and allows up to 5 passengers per vehicle. Please note that the dedicated Polaris RZR listed under the Racing Clinic applies specifically to the Racing Clinic and not the Guided Night Ride.",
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
    { label: "Guided Night Rides" },
  ],
};
export default function Page() {
  return <ExperienceDetailPage data={guidedNightRideData} />;
}
