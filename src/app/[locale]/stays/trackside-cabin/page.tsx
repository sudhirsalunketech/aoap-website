import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import React from "react";

const tracksideCabinData: StayDetailData = {
  id: "trackside-cabin",
  title: "Trackside Standard Cabin",
  subtitle: "Steps From The Start Lines",
  description: [
    "Wake up to the sound of engines and the first light brushing across five freshly groomed dirt race tracks just steps from your door. This is the only cabin at AOA Park located trackside, designed for guests who want to maximize ride time without giving up comfort. Step outside, gear up, and roll straight onto the track before most resorts have finished brewing coffee.",
    "Your stay is fully all-inclusive, blending immersive off-road adventure with curated resort luxury. Before you arrive, our pre-arrival team plans your entire experience around your preferences coordinating meals, guided trail rides, racing clinics, night rides, and reserved Polaris UTV time so every day flows effortlessly. From freestyle riding across the property to exploring the legendary &quot;Green Country&quot; terrain near Grand Lake, this cabin delivers an experience that's built around motion, freedom, and adrenaline without sacrificing ease or service.",
  ],
  mediaItems: [
    {
      src: "/images/stays/track-cabin-1.png",
      type: "image",
      alt: "Trackside cabin exterior near track",
    },
    {
      src: "/images/stays/trackside-cabin-2.jpg",
      type: "image",
      alt: "Trackside cabin interior",
    },
    {
      src: "/images/stays/track-cabin-2.jpg",
      type: "image",
      alt: "Trackside cabin living area",
    },
    {
      src: "/images/stays/trackside-cabin-4.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
    {
      src: "/images/stays/track-cabin-3.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
    {
      src: "/images/stays/track-cabin-4.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
    {
      src: "/images/stays/trackside-cabin-5.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "11:00",
    occupancy: "Max 4",
    bedType: "2 King",
  },
  amenities: [
    { icon: "/icons/bed.svg", text: "2 King-Sized Beds" },
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/cables.svg", text: "Cable" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/images/svg/fridge.svg", text: "Mini Fridge" },
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
  ],
  faqItems: [
    {
      question: "How many people can stay in this cabin?",
      answer: (
        <>
          This cabin comfortably sleeps up to <strong>4 guests</strong> with{" "}
          <strong>two king-sized beds</strong>, offering plenty of space to
          relax.
        </>
      ),
    },
    {
      question: "Where is this cabin located within the park?",
      answer: (
        <>
          The Trackside Standard Cabin is located{" "}
          <strong>right next to the dirt race tracks</strong>, offering{" "}
          <strong>panoramic views of the track area</strong> and{" "}
          <strong>easy access to track activities</strong>.
        </>
      ),
    },
    {
      question: "Does this cabin include a private bathroom?",
      answer: (
        <>
          Yes. The cabin includes a{" "}
          <strong>private bathroom with a full-pressure shower</strong>.
        </>
      ),
    },
    {
      question: "Does the cabin have a kitchen?",
      answer: (
        <>
          There is no full kitchen, but the cabin includes a{" "}
          <strong>mini fridge and microwave</strong>, ideal for{" "}
          <strong>drinks, snacks, and leftovers</strong>.
        </>
      ),
    },
    {
      question: "Is Wi-Fi available in this cabin?",
      answer: (
        <>
          Yes. The cabin offers <strong>strong Wi-Fi</strong>, allowing guests
          to <strong>stay connected</strong> during their stay.
        </>
      ),
    },
    {
      question: "Does the cabin have air conditioning and heat?",
      answer: (
        <>
          Yes. The cabin includes <strong>air conditioning and heat</strong> for
          comfort in different weather conditions.
        </>
      ),
    },
    {
      question: "What is included with this cabin stay?",
      answer: (
        <>
          This cabin is part of AOA Park&apos;s fully all-inclusive experience,
          which includes <strong>cabin lodging</strong>,{" "}
          <strong>all meals</strong>, <strong>guided trail rides</strong>,{" "}
          <strong>racing clinics</strong>, <strong>night rides</strong>,{" "}
          <strong>resort amenities</strong>, and{" "}
          <strong>
            Polaris RZR riding time with gas, gear, and insurance included
          </strong>
          .
        </>
      ),
    },
    {
      question: "Who typically chooses this cabin?",
      answer: (
        <>
          Guests choose this cabin for its <strong>trackside location</strong>,{" "}
          <strong>spacious layout</strong>, and{" "}
          <strong>two king-bed setup</strong>, especially those who want to{" "}
          <strong>stay close to the racing action</strong>.
        </>
      ),
    },
    {
      question: "Who might prefer a different cabin?",
      answer: (
        <>
          Guests who prefer staying <strong>farther from the track area</strong>{" "}
          may choose a cabin located in a different part of the park.
        </>
      ),
    },
  ],
  mapImage: "/images/stays/map.jpeg",
  mapAlt: "Located right next to the dirt race tracks",
  highlights: [
    {
      title: "All-Inclusive Pricing",
      description:
        "One price covers all food, excursions, activities, and luxuries",
    },
    {
      title: "Reserve Your Polaris UTV",
      description: "Book a time and ride to your heart’s content!",
    },
    {
      title: "Steps From The Start Lines",
      description: "Wake up and ride, what more could you ask for?",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Trackside Standard Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={tracksideCabinData} />;
};

export default Page;
