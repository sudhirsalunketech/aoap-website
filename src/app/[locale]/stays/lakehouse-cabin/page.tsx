import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const lakeCabinData: StayDetailData = {
  id: "lakehouse-cabin",
  title: "Lake Cabin",
  subtitle: "Private Deck Over the Water",
  description:
    "Begin your day on a private deck overlooking the water as the sun rises across the lake. This lakeside cabin offers a rare balance: a peaceful, secluded retreat paired with one of the most immersive all-inclusive off-road experiences in the country.",
  mediaItems: [
    {
      src: "/images/lakehouse-cabin.png",
      type: "image",
      alt: "Lakehouse cabin exterior",
    },
    {
      src: "/images/stays/lakehouse-cabin-1.jpg",
      type: "image",
      alt: "Lakehouse cabin interior",
    },
    {
      src: "/images/stays/lakehouse-cabin-2.png",
      type: "image",
      alt: "Lakehouse cabin living area",
    },
    {
      src: "/images/stays/lakehouse-cabin-3.jpg",
      type: "image",
      alt: "Lakehouse cabin bedroom",
    },
  ],
  info: {
    checkIn: "Coordinated by concierge",
    checkOut: "Coordinated by concierge",
    cabinSize: "Secluded log cabin",
    occupancy: "Inquire for details",
    bedType: "1 King-Sized Bed",
  },
  essentials: [
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
  ],
  specials: [
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/images/svg/kitchen.svg", text: "Kitchenette" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/monitor.svg", text: "TV" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
  ],
  mapImage: "/images/green-bg-map.png",
  mapAlt: "Located on the banks of a lake",
  highlights: [
    {
      title: "All-Inclusive Price",
      description: "All-you-can-eat, all-you-can-play, all-you-can-adventure",
    },
    {
      title: "Polaris UTV Fleet",
      description: "Reserve a time, check out a machine, and drive!",
    },
    {
      title: "Private Deck Over the Water",
      description: "Your own serene lakeside sanctuary",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Lake Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={lakeCabinData} />;
};

export default Page;
