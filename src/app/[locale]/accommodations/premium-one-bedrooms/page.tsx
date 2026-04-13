import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/accommodations/premium-one-bedrooms"),
  },
};

const premiumOneBedroomData: StayDetailData = {
  id: "premium-one-bedrooms",
  title: "Premium One Bedrooms",
  subtitle: "Your Crew. Your Adventure.",
  description: [
    "The most affordable way to experience AOAP without compromising on comfort. These duplex style units are the perfect choice for couples or large groups of friends who want to stay together while maintaining their own private space. Each room offers a refined, hotel style layout with a premium king sized bed and modern essentials, serving as the ultimate basecamp for your all-inclusive journey.",
  ],
  mediaItems: [
    {
      src: "/images/stays/premium-one-bedroom-1.webp",
      type: "image",
      alt: "Premium One Bedroom exterior view",
    },
    {
      src: "/images/stays/premium-one-bedroom-2.webp",
      type: "image",
      alt: "Premium One Bedroom exterior view",
    },
    {
      src: "/images/stays/premium-one-bedroom-3.webp",
      type: "image",
      alt: "Premium One Bedroom exterior view",
    },
    {
      src: "/images/stays/standard-one-bedrooms.webp",
      type: "image",
      alt: "Premium One Bedroom interior view",
    },
    {
      src: "/images/all-inclusive-experience/guided-trail-rides-5.webp",
      type: "image",
      alt: "Premium One Bedroom interior",
    },
    {
      src: "/images/stays/premium-onebedroom-kingbed-v1-1.webp",
      type: "image",
      alt: "Premium One Bedroom interior",
    },
    {
      src: "/images/stays/premium-onebedroom-kingbed-v1-2.webp",
      type: "image",
      alt: "Premium One Bedroom interior",
    },
    {
      src: "/images/stays/premium-onebedroom-kingbed-v1-3.webp",
      type: "image",
      alt: "Premium One Bedroom interior",
    },
    {
      src: "/images/stays/premium-onebedroom-kingbed-v1-4.webp",
      type: "image",
      alt: "Premium One Bedroom interior",
    },
  ],
  info: {
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    occupancy: "Max 2",
    bedType: "1 King",
  },
  amenities: [
    { icon: "/icons/bed.svg", text: "1 King-Sized Bed" },
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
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
      question: "How many guests can stay in the Premium One Bedroom?",
      answer: (
        <>
          The Premium One Bedroom has a{" "}
          <strong>maximum occupancy of 2 guests</strong>, ideal for{" "}
          <strong>couples or solo travelers</strong>.
        </>
      ),
    },
    {
      question: "What bed and bathroom setup is included?",
      answer: (
        <>
          This unit includes <strong>one king-sized bed</strong> and a{" "}
          <strong>private full bathroom</strong>.
        </>
      ),
    },
    {
      question: "Does this unit include a kitchen?",
      answer: (
        <>
          It does not include a full kitchen, but it comes with a{" "}
          <strong>mini fridge and microwave</strong> for essentials.
        </>
      ),
    },
    {
      question: "Is Wi-Fi and climate control available?",
      answer: (
        <>
          Yes. The Premium One Bedroom includes{" "}
          <strong>Wi-Fi, air conditioning, and heat</strong> for a comfortable
          stay.
        </>
      ),
    },
    {
      question: "What is included with a Premium One Bedroom stay?",
      answer: (
        <>
          Your stay is part of AOAP&apos;s all-inclusive experience with{" "}
          <strong>
            cabin lodging, meals, guided activities, Polaris riding
          </strong>
          , and <strong>access to resort amenities</strong>.
        </>
      ),
    },
  ],
  mapImage: "/images/map_image_new.webp",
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
    { label: "Accommodations", href: "/accommodations" },
    { label: "Premium One Bedroom" },
  ],
};

const Page = () => {
  return <StayDetailPage data={premiumOneBedroomData} />;
};

export default Page;
