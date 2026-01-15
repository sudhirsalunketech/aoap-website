import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const duplexCabinData: StayDetailData = {
  id: "duplex-cabins",
  title: "Duplex Cabins",
  subtitle: "All-Inclusive Adventure Getaway",
  description:
    "Everything you need for an unforgettable off-road getaway, wrapped into one smart, all-inclusive stay. Designed for couples or solo travelers, the Duplex Cabin puts you steps from everything that matters.",
  mediaItems: [
    {
      src: "/images/stays/duplex-one-bedroom.png",
      type: "image",
      alt: "Duplex One Bedroom exterior view",
    },
    {
      src: "/images/stays/duplex-one-bedroom-1.jpg",
      type: "image",
      alt: "Duplex One Bedroom interior",
    },
    {
      src: "/images/stays/duplex-one-bedroom-2.jpg",
      type: "image",
      alt: "Duplex One Bedroom living area",
    },
    {
      src: "/images/stays/duplex-one-bedroom-3.jpg",
      type: "image",
      alt: "Duplex One Bedroom bedroom",
    },
    {
      src: "/images/stays/duplex-one-bedroom-4.jpg",
      type: "image",
      alt: "Duplex One Bedroom cabin surroundings",
    },
  ],
  info: {
    checkIn: "Coordinated pre-arrival",
    checkOut: "Coordinated pre-arrival",
    cabinSize: "Single-room layout",
    occupancy: "Maximum 2 guests",
    bedType: "1 King-sized bed",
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
    { label: "Duplex Cabins" },
  ],
};

const Page = () => {
  return <StayDetailPage data={duplexCabinData} />;
};

export default Page;
