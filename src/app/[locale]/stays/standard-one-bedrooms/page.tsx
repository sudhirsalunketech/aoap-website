import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import React from "react";

const duplexCabinData: StayDetailData = {
  id: "duplex-cabins",
  title: "Standard One Bedroom",
  subtitle: "Adventure with Your Inner Circle",
  description: [
    "The most affordable way to experience AOAP without compromising on comfort. These duplex style units are the perfect choice for couples or large groups of friends who want to stay together while maintaining their own private space. Each room offers a refined, hotel style layout with a premium king sized bed and modern essentials, serving as the ultimate basecamp for your all-inclusive journey.",
    // "Designed for couples or solo travelers, the Duplex Cabin puts you steps from everything that matters. Dining, trails, tracks, and the seasonal pool complex are all within easy walking distance, making it effortless to move from ride time to relaxation and back again. Before you arrive, our pre-arrival team customizes your schedule coordinating Polaris reservations, guided clinics, trail excursions, and meals so your days stay simple and your throttle time stays high. Ride freestyle across the property, sharpen your skills on the track, explore the rolling terrain of Oklahoma's &quot;Green Country,&quot; or join a glow-whip night ride beneath a clear night sky. It's all included and always within reach.",
  ],
  mediaItems: [
    {
      src: "/images/stays/duplex-one-bedroom.png",
      type: "image",
      alt: "Duplex One Bedroom exterior view",
    },
    {
      src: "/images/stays/duplex-one-bedroom-1.jpg",
      type: "image",
      alt: "Duplex One Bedroom living area",
    },
    {
      src: "/images/stays/details-image-1.png",
      type: "image",
      alt: "Duplex One Bedroom exterior view",
    },
    {
      src: "/images/stays/details-image-2.png",
      type: "image",
      alt: "Duplex One Bedroom interior",
    },
    {
      src: "/images/stays/duplex-one-bedroom-2.jpg",
      type: "image",
      alt: "Duplex One Bedroom living area",
    },
    {
      src: "/images/stays/details-image-3.jpg",
      type: "image",
      alt: "Duplex One Bedroom bedroom",
    },
  ],
  info: {
    checkIn: "3:00 PM",
    checkOut: "11:00",
    occupancy: "Max 2",
    bedType: "1 King",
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
      question: "How many people can stay in a Duplex Cabin?",
      answer: (
        <>
          Each Duplex Cabin has a <strong>maximum occupancy of 2 guests</strong>
          , making it ideal for <strong>couples or solo travelers</strong>.
        </>
      ),
    },
    {
      question: "Where are the Duplex Cabins located within the park?",
      answer: (
        <>
          The Duplex Cabins are located <strong>near the restaurant</strong> and
          within{" "}
          <strong>
            short walking distance to dining, the seasonal pool complex, trails,
            and tracks
          </strong>
          .
        </>
      ),
    },
    {
      question: "How many bedrooms and bathrooms does the cabin have?",
      answer: (
        <>
          The Duplex Cabin features a <strong>single-room layout</strong> with{" "}
          <strong>one king-sized bed</strong> and a{" "}
          <strong>private bathroom with a shower</strong>.
        </>
      ),
    },
    {
      question: "Does the Duplex Cabin have a kitchen?",
      answer: (
        <>
          There is no full kitchen. The cabin includes a{" "}
          <strong>mini fridge</strong>, ideal for{" "}
          <strong>cold drinks and snacks</strong>.
        </>
      ),
    },
    {
      question: "Is Wi-Fi available in the Duplex Cabin?",
      answer: (
        <>
          Yes. The cabin includes <strong>strong Wi-Fi</strong>, suitable for{" "}
          <strong>uploading photos or staying connected</strong> during your
          stay.
        </>
      ),
    },
    {
      question: "Does the cabin have air conditioning and heat?",
      answer: (
        <>
          Yes. The Duplex Cabin includes{" "}
          <strong>efficient air conditioning and heat</strong> for climate
          control.
        </>
      ),
    },
    {
      question: "What is included with a Duplex Cabin stay?",
      answer: (
        <>
          The Duplex Cabin is part of AOA Park&apos;s fully all-inclusive
          experience, which includes <strong>cabin lodging</strong>,{" "}
          <strong>meals</strong>, <strong>guided rides and excursions</strong>,{" "}
          <strong>
            Polaris RZR riding time with fuel and insurance included
          </strong>
          , and <strong>access to resort amenities</strong>.
        </>
      ),
    },
    {
      question: "Who typically chooses the Duplex Cabin?",
      answer: (
        <>
          Guests choose the Duplex Cabin for its{" "}
          <strong>single-room simplicity</strong>,{" "}
          <strong>close proximity to dining and activities</strong>, and{" "}
          <strong>efficient layout</strong>, especially{" "}
          <strong>
            couples or solo guests who want everything within arm&apos;s reach
          </strong>
          .
        </>
      ),
    },
    {
      question: "Who might prefer a different cabin?",
      answer: (
        <>
          Guests <strong>traveling with more than two people</strong> or looking
          for a <strong>multi-room cabin layout</strong> may prefer a different
          cabin option.
        </>
      ),
    },
  ],
  mapImage: "/images/map_image_new.png",
  mapAlt: "Located near the restaurant and tracks",
  highlights: [
    {
      title: "All-Inclusive Adventure Getaway",
      description: "Everything you see is included in the price",
    },
    {
      title: "Polaris UTV Reservations",
      description: "Easy check-out, safety test, and you’re good to drive!",
    },
    {
      title: "Walk-To-Everything",
      description:
        "Dining, pool (seasonal), trails & tracks just a stroll away",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Standard One Bedroom" },
  ],
};

const Page = () => {
  return <StayDetailPage data={duplexCabinData} />;
};

export default Page;
