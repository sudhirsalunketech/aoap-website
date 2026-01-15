import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const familyCabinData: StayDetailData = {
  id: "family-cabins",
  title: "Family Cabin",
  subtitle: "All-Inclusive Family Getaway",
  description:
    "Nowhere else delivers an all-inclusive off-road resort experience built to thrill the whole family. This is your home base for shared adventure: a warm log-and-wood retreat designed for time together, with space to regroup between rides, meals, and activities.",
  mediaItems: [
    {
      src: "/images/stays/family-cabin-1.jpg",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/family-cabin-2.jpg",
      type: "image",
      alt: "Family cabin interior",
    },
    {
      src: "/images/cabin-images/cabin-image-2.png",
      type: "image",
      alt: "Family cabin living area",
    },
    {
      src: "/images/cabin-images/cabin-image-3.png",
      type: "image",
      alt: "Family cabin bedroom",
    },
  ],
  info: {
    checkIn: "Coordinated pre-arrival",
    checkOut: "Coordinated pre-arrival",
    cabinSize: "Two real bedrooms",
    occupancy: "Up to 4 guests",
    bedType: "2 King-Sized Beds",
  },
  essentials: [
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
  ],
  specials: [
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/images/svg/fridge.svg", text: "Full-Size Refrigerator" },
    { icon: "/images/svg/kitchen.svg", text: "Kitchen / Kitchenette" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/monitor.svg", text: "TV" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
  ],
  mapImage: "/images/green-bg-map.png",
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
