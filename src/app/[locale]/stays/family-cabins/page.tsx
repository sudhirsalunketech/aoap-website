import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const familyCabinData: StayDetailData = {
  id: "family-cabins",
  title: "Family Cabins",
  subtitle: "BRAND NEW!",
  description: [
    "Unwind in elevated comfort in our brand new Luxury 1-Bedroom Cabin, thoughtfully designed for guests who value both space and style. This private retreat features two beautifully appointed bedrooms and a modern, spa-inspired bathroom, offering the perfect blend of relaxation, functionality, and sophistication.",
    "The cabin includes convenient in-room amenities such as a refrigerator, microwave, and Keurig® coffee machine—perfect for easy mornings, quick meals, or winding down after a full day of adventure. With an open, inviting layout and carefully curated finishes, every detail has been designed to enhance your stay.",
    "Ideal for couples, families, or small groups, this two-bedroom cabin delivers a cozy yet upscale atmosphere with all the essentials for a seamless, stress-free getaway—luxury lodging, thoughtfully placed in the heart of the outdoors.",
  ],
  mediaItems: [
    {
      src: "/images/stays/family-cabin-1.jpg",
      type: "image",
      alt: "Family Cabins Exterior",
    },
    {
      src: "/images/stays/family-cabin-2.jpg",
      type: "image",
      alt: "Family Cabins Interior",
    },
    {
      src: "/images/cabin-images/cabin-image-2.png",
      type: "image",
      alt: "Family Cabins Living Area",
    },
    {
      src: "/images/cabin-images/cabin-image-3.png",
      type: "image",
      alt: "Family Cabins Bedroom",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "12:00",
    cabinSize: "1000 sq.Ft.",
    occupancy: "Maximum 2",
    bedType: "King Size & Bunk Beds",
  },
  discount: {
    percentage: 10,
    description: "Save 10% on All Cabin Stays – Book online before",
    deadline: "Sept 30th",
    additionalText:
      "We can't wait to welcome you to an adventure like no other. Whether it's your first visit or your tenth, there's always something new to discover.",
  },
  essentials: [
    {
      icon: "/icons/air-conditioning.svg",
      text: "Air Conditioning",
    },
    {
      icon: "/icons/power-cable.svg",
      text: "Electricity",
    },
    {
      icon: "/icons/thermometer.svg",
      text: "Heat",
    },
    {
      icon: "/icons/wifi-rounded-border.svg",
      text: "Wifi",
    },
    {
      icon: "/icons/fan.svg",
      text: "Fan",
    },
    {
      icon: "/icons/bed.svg",
      text: "King bed & Bunk beds",
    },
  ],
  specials: [
    {
      icon: "/icons/private-bathroom.svg",
      text: "Private Bathroom",
    },
    {
      icon: "/images/svg/bathtub.svg",
      text: "Private Shower",
    },
    {
      icon: "/images/svg/microwave.svg",
      text: "Microwave",
    },
    {
      icon: "/images/svg/fridge.svg",
      text: "Mini Fridge",
    },
    {
      icon: "/icons/monitor.svg",
      text: "TV",
    },
    {
      icon: "/icons/cables.svg",
      text: "Cable",
    },
  ],
  mapImage: "/images/green-bg-map.png",
  mapAlt: "Map",
  highlights: [
    {
      title: "All-Inclusive Adventure Getaway",
      description: "Everything you see is included in the price",
    },
    {
      title: "Polaris UTV Reservations",
      description:
        "Easy check-out, safety test, and you&apos;re good to drive!",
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
    { label: "Family Cabins" },
  ],
};

const Page = () => {
  return <StayDetailPage data={familyCabinData} />;
};

export default Page;
