import { type StayCardData } from "../../components/stays/StayCard";

export const stayCards: StayCardData[] = [
  {
    id: "1",
    image: "/images/stays/family-cabin-1.jpg",
    imageAlt: "Family Cabins",
    subtitle: "Vacation With The Whole Crew",
    title: "Family Cabins",
    guests: "Up to 6 guests",
    description:
      "Bring the whole crew together for the ultimate family retreat. Our 2-bedroom, 2-bathroom cabins offer the perfect balance of shared space and private comfort. With custom-designed convertible sleeper sofas, you can comfortably sleep up to six guests, making your world-class adventure both memorable and affordable.",
    amenities: [
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "2 Bedrooms",
        label: "2 Bedrooms",
      },
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "Sleeper Sofa",
        label: "Sleeper Sofa",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Full Fridge",
        label: "Full Fridge",
      },
      {
        imagePath: "/icons/monitor.svg",
        imageAlt: "TV/Wi-Fi",
        label: "TV/Wi-Fi",
      },
    ],
    link: "/stays/family-cabins",
    layout: "image-right",
  },
  {
    id: "2",
    image: "/images/luxury-one-bedroom.png",
    imageAlt: "Luxury One Bedrooms",
    subtitle: "Sleep in Comfort",
    title: "Luxury One Bedrooms",
    guests: "Maximum 2 guests",
    description:
      "Experience the thrill of the track without sacrificing luxury. Our modern-rustic one-bedroom units offer easy access to every adventure while providing a peaceful, private sanctuary to recharge after a day of play.",
    amenities: [
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Full sized fridge",
        label: "Full sized fridge",
      },
      {
        imagePath: "/icons/monitor.svg",
        imageAlt: "TV/Wifi",
        label: "TV/Wifi",
      },
      {
        imagePath: "/icons/private-bathroom.svg",
        imageAlt: "Full Bathroom",
        label: "Full Bathroom",
      },
    ],
    link: "/stays/luxury-one-bedrooms",
    layout: "image-left",
  },
  {
    id: "3",
    image: "/images/stays/track-cabin-1.png",
    imageAlt: "Trackside Cabins",
    subtitle: "Be in the Middle of the Action",
    title: "Trackside Cabins",
    guests: "Up to 4 guests",
    description:
      "Great for groups of couples or friend circles looking to stay close to the action. These cabins provide a comfortable, private retreat for four, perfectly situated so your whole group can get right into the action.",
    amenities: [
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "2 King Beds",
        label: "2 King Beds",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Full Fridge",
        label: "Full Fridge",
      },
      {
        imagePath: "/icons/location-pin.svg",
        imageAlt: "Pool Access",
        label: "Pool Access",
      },
      {
        imagePath: "/icons/private-bathroom.svg",
        imageAlt: "Full Bathroom",
        label: "Full Bathroom",
      },
    ],
    link: "/stays/trackside-cabin",
    layout: "image-right",
  },
  {
    id: "4",
    image: "/images/stays/duplex-one-bedroom-1.jpg",
    imageAlt: "Standard One Bedrooms",
    subtitle: "Adventure with Your Inner Circle",
    title: "Standard One Bedrooms",
    guests: "Maximum 2 guests",
    description:
      "The most affordable way to experience AOAP without compromising on comfort. These duplex style units are the perfect choice for couples or large groups of friends who want to stay together while maintaining their own private space. Each room offers a refined, hotel style layout with a premium king sized bed and modern essentials, serving as the ultimate basecamp for your all-inclusive journey.",
    amenities: [
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
      {
        imagePath: "/icons/private-bathroom.svg",
        imageAlt: "Full Bathroom",
        label: "Full Bathroom",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Mini Fridge",
        label: "Mini Fridge",
      },
      {
        imagePath: "/icons/monitor.svg",
        imageAlt: "TV/Wi-Fi",
        label: "TV/Wi-Fi",
      },
    ],
    link: "/stays/standard-one-bedrooms",
    layout: "image-left",
  },
  {
    id: "5",
    image: "/images/lakehouse-cabin.png",
    imageAlt: "Pond Cabin",
    subtitle: "The Ultimate Romantic Getaway",
    title: "Pond Cabin",
    guests: "Maximum 2 guests",
    description:
      "The perfect escape for couples seeking privacy and scenery. Enjoy your own personal pond and a spacious deck that offers both serene water views and exciting glimpses of the track. This modern-rustic retreat features a king-sized bed and a full kitchen, providing everything you need for an intimate, self-contained adventure.",
    amenities: [
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
      {
        imagePath: "/icons/location-pin.svg",
        imageAlt: "Personal Pond",
        label: "Personal Pond",
      },
      {
        imagePath: "/images/svg/kitchen.svg",
        imageAlt: "Full Kitchen",
        label: "Full Kitchen",
      },
      {
        imagePath: "/icons/private-bathroom.svg",
        imageAlt: "Full Bathroom",
        label: "Full Bathroom",
      },
    ],
    link: "/stays/pond-cabin",
    layout: "image-right",
  },
];
