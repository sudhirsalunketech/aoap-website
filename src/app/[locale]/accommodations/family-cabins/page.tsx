import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/accommodations/family-cabins"),
  },
};

const familyCabinData: StayDetailData = {
  id: "family-cabins",
  title: "Luxury Family Cabins",
  subtitle: "Vacation With The Whole Crew",
  description: [
    "Bring the whole crew together for the ultimate family retreat. Our 2-bedroom, 2-bathroom cabins offer the perfect balance of shared space and private comfort. With custom-designed convertible sleeper sofas, you can comfortably sleep up to six guests, making your world-class adventure both memorable and affordable.",
  ],
  mediaItems: [
    {
      src: "/images/stays/luxury-family-cabins-1.webp",
      type: "image",
      alt: "Family cabin exterior",
    },

    {
      src: "/images/stays/luxury-family-cabins-2.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-cabins-3.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-cabins-4.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-cabins-5.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-cabins-6.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-cabins-7.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-bedroom-outside-1.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-bedroom-outside-2.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/luxury-family-bedroom-outside-3.webp",
      type: "image",
      alt: "Family cabin exterior",
    },
  ],
  info: {
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    occupancy: "Up to 6",
    bedType: "2 King",
  },

  amenities: [
    { icon: "/icons/bed.svg", text: "2 King-Sized Beds" },
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/images/svg/fridge.svg", text: "Full-Size Refrigerator" },
    { icon: "/images/svg/kitchen.svg", text: "Kitchen / Kitchenette" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/icons/monitor.svg", text: "TV" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
  ],
  faqItems: [
    {
      question: "How many people can stay in the Luxury Family Cabin?",
      answer: (
        <>
          The Luxury Family Cabin sleeps up to <strong>6 guests</strong>{" "}
          comfortably in{" "}
          <strong>two real bedrooms, each with a king-size bed</strong>.
        </>
      ),
    },
    {
      question: "Where is the Luxury Family Cabin located within the park?",
      answer: (
        <>
          The Luxury Family Cabin is <strong>centrally located</strong>, with{" "}
          <strong>
            easy walking access to the tracks, dining, and the seasonal pool
            complex
          </strong>
          .
        </>
      ),
    },
    {
      question:
        "How many bedrooms and bathrooms does this Luxury Family Cabin have?",
      answer: (
        <>
          The Luxury Family Cabin features <strong>two bedrooms</strong> and{" "}
          <strong>
            two bathrooms with a private shower, generous vanity, and fresh
            linens
          </strong>
          .
        </>
      ),
    },
    {
      question:
        "Does this Luxury Family Cabin include indoor living space for the whole family?",
      answer: (
        <>
          Yes. It includes a{" "}
          <strong>Luxury Family living room with a large couch and TV</strong>,
          ideal for relaxing, movie nights, or downtime between activities.
        </>
      ),
    },
    {
      question: "Does the Luxury Family Cabin include outdoor space?",
      answer: (
        <>
          Yes. All Luxury Family Cabins include{" "}
          <strong>outdoor patio space</strong>.{" "}
          <strong>Some Luxury Family Cabins include a private hot tub</strong>,
          while others feature patio furniture for lounging.
        </>
      ),
    },
    {
      question:
        "What makes the Luxury Family Cabin different from other cabins?",
      answer: (
        <>
          The Luxury Family Cabin is{" "}
          <strong>designed specifically for families staying together</strong>,
          combining multiple bedrooms, shared living space, and central access
          to park amenities within the all-inclusive experience.
        </>
      ),
    },
    {
      question: "What is included with a Luxury Family Cabin stay?",
      answer: (
        <>
          The Luxury Family Cabin is part of AOA Park&apos;s fully all-inclusive
          experience, which includes:
          <br />
          <br />
          <strong>Cabin lodging</strong>
          <br />
          <strong>All meals</strong>
          <br />
          <strong>Guided excursions and activities</strong>
          <br />
          <strong>Polaris riding time with fuel and insurance included</strong>
          <br />
          <strong>Resort amenities and family activities</strong>
        </>
      ),
    },
    {
      question:
        "How are Polaris machines handled for this Luxury Family Cabin?",
      answer: (
        <>
          Polaris machines are{" "}
          <strong>reserved and checked out for scheduled sessions</strong>. The{" "}
          <strong>pre-arrival team coordinates</strong> check-in times, ride
          schedules, and excursions before your stay. 4-seat machines are
          available based on inventory.
        </>
      ),
    },
    {
      question: "Are there any seasonal notes guests should know about?",
      answer: (
        <>
          Yes. The pool, splash pad, and some water amenities are typically
          closed seasonally from <strong>October 15 through March 15</strong>.
        </>
      ),
    },
    {
      question: "Who typically chooses the Luxury Family Cabin?",
      answer: (
        <>
          Guests choose the Luxury Family Cabin for its{" "}
          <strong>
            two-bedroom layout, shared living space, and central location
          </strong>
          , making it well-suited for families who want to experience the park
          together.
        </>
      ),
    },
    {
      question: "Who might prefer a different cabin?",
      answer: (
        <>
          Guests looking for a{" "}
          <strong>more secluded or lakeside setting</strong>, or a different
          cabin layout, may prefer another cabin option within the park.
        </>
      ),
    },
  ],
  mapImage: "/images/map_image_new.webp",
  mapAlt: "Centrally located close to tracks, pool, and dining",
  highlights: [
    {
      title: "All-Inclusive Family Getaway",
      description: "One nightly total for: food, excursions, activities, more",
    },
    {
      title: "Polaris UTV Racing Adventure",
      description: "Book a time and enjoy! Gas & insurance included",
    },
    {
      title: "Close To The Action",
      description: "Centrally located, close to tracks, pool, and dining",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Accommodations", href: "/accommodations" },
    { label: "Luxury Family Cabins" },
  ],
};

const Page = () => {
  return <StayDetailPage data={familyCabinData} />;
};

export default Page;
