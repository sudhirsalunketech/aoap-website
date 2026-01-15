import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const tracksideCabinData: StayDetailData = {
  id: "trackside-cabin",
  title: "Trackside Standard Cabin",
  subtitle: "Steps From The Start Lines",
  description:
    "Wake up to the sound of engines and the first light brushing across five freshly groomed dirt race tracks—just steps from your door. This is the only cabin at AOA Park located trackside, designed for guests who want to maximize ride time without giving up comfort.",
  mediaItems: [
    {
      src: "/images/stays/trackside-cabin-1.jpg",
      type: "image",
      alt: "Trackside cabin exterior near track",
    },
    {
      src: "/images/stays/trackside-cabin-2.jpg",
      type: "image",
      alt: "Trackside cabin interior",
    },
    {
      src: "/images/stays/trackside-cabin-3.png",
      type: "image",
      alt: "Trackside cabin living area",
    },
    {
      src: "/images/stays/trackside-cabin-4.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
  ],
  info: {
    checkIn: "Coordinated pre-arrival",
    checkOut: "Coordinated pre-arrival",
    cabinSize: "Spacious layout",
    occupancy: "Up to 4 guests",
    bedType: "2 King-Sized Beds",
  },
  essentials: [
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
  ],
  specials: [
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/images/svg/fridge.svg", text: "Mini Fridge" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/cables.svg", text: "Cable" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
  ],
  mapImage: "/images/green-bg-map.png",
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
      description: "Wake up and ride; steps from the start lines",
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
