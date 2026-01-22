import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import React from "react";

const familyCabinData: StayDetailData = {
  id: "family-cabins",
  title: "Family Cabin",
  subtitle: "All-Inclusive Family Getaway",
  description: [
    "Nowhere else delivers an all inclusive off-road resort experience built to thrill the whole family. At first light, the kids press up to the windows to watch the sun skim across five freshly groomed dirt tracks then, just minutes later (after fixing one helmet that somehow went on sideways), you're rolling out together and the first laughs and screams of the day fill the air.",
    "This is your home base for shared adventure: a warm log-and-wood retreat designed for time together, with space to regroup between rides, meals, and activities. Before you arrive, our team customizes the plan around your family coordinating dining, guided excursions, and reserved Polaris UTV sessions so your days run smoothly from the moment you check in. Move at your own pace: ride freestyle across the property, take a coached racing clinic, explore the iconic &quot;Green Country&quot; terrain near Grand Lake, or cap the night with a guided glow-whip ride under Oklahoma stars. It's a trip built around freedom, adrenaline, and the kind of memories your family will talk about all year.",
  ],
  mediaItems: [
    {
      src: "/images/stays/family-cabin-1.jpg",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/family-cabin-2.jpg",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/family-cabin-3.jpg",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/family-cabin-4.jpg",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/family-cabin-5.jpg",
      type: "image",
      alt: "Family cabin exterior",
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
      question: "How many people can stay in the Family Cabin?",
      answer: (
        <>
          The Family Cabin sleeps up to <strong>4 guests</strong> comfortably in{" "}
          <strong>two real bedrooms, each with a king-size bed</strong>.
        </>
      ),
    },
    {
      question: "Where is the Family Cabin located within the park?",
      answer: (
        <>
          The Family Cabin is <strong>centrally located</strong>, with{" "}
          <strong>
            easy walking access to the tracks, dining, and the seasonal pool
            complex
          </strong>
          .
        </>
      ),
    },
    {
      question: "How many bedrooms and bathrooms does this cabin have?",
      answer: (
        <>
          The cabin features <strong>two bedrooms</strong> and{" "}
          <strong>
            one full bathroom with a private shower, generous vanity, and fresh
            linens
          </strong>
          .
        </>
      ),
    },
    {
      question: "Does the Family Cabin have a kitchen?",
      answer: (
        <>
          Yes. The cabin includes an{" "}
          <strong>open-concept kitchen and dining area</strong> with a{" "}
          <strong>full-size refrigerator</strong>, designed for meals, snacks,
          and family time.
        </>
      ),
    },
    {
      question:
        "Does this cabin include indoor living space for the whole family?",
      answer: (
        <>
          Yes. It includes a{" "}
          <strong>family living room with a large couch and TV</strong>, ideal
          for relaxing, movie nights, or downtime between activities.
        </>
      ),
    },
    {
      question: "Does the Family Cabin include outdoor space?",
      answer: (
        <>
          Yes. All Family Cabins include <strong>outdoor patio space</strong>.{" "}
          <strong>Some trim levels include a private hot tub and sauna</strong>,
          while others feature patio furniture for lounging.
        </>
      ),
    },
    {
      question: "What makes the Family Cabin different from other cabins?",
      answer: (
        <>
          The Family Cabin is{" "}
          <strong>designed specifically for families staying together</strong>,
          combining multiple bedrooms, shared living space, and central access
          to park amenities within the all-inclusive experience.
        </>
      ),
    },
    {
      question: "What is included with a Family Cabin stay?",
      answer: (
        <>
          The Family Cabin is part of AOA Park&apos;s fully all-inclusive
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
      question: "How are Polaris machines handled for this cabin?",
      answer: (
        <>
          Polaris machines are{" "}
          <strong>reserved and checked out for scheduled sessions</strong>. The{" "}
          <strong>pre-arrival team coordinates</strong> check-in times, ride
          schedules, and excursions before your stay. Both 2-seat and 4-seat
          machines are available based on inventory.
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
      question: "Who typically chooses the Family Cabin?",
      answer: (
        <>
          Guests choose the Family Cabin for its{" "}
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
  mapImage: "/images/stays/map.jpeg",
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
    { label: "Stays", href: "/stays" },
    { label: "Family Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={familyCabinData} />;
};

export default Page;
