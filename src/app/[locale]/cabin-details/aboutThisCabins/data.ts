import { StaticImageData } from "next/image";
import cabinImage1 from "../../../../../public/images/cabin-images/cabin-image-2.webp";
import cabinImage2 from "../../../../../public/images/cabin-images/cabin-image-3.png";
import cabinImage3 from "../../../../../public/images/cabin-images/cabin-image-4.webp";

// 1. Define the sub-interfaces
interface SleepingArrangement {
  id: string;
  room_name?: string;
  bed_type?: string;
  image_url: StaticImageData;
  description: string;
}

interface CabinLocation {
  type: string;
  access: string;
}

// 2. Define the main Cabin interface
export interface Cabin {
  cabin_id: string;
  title: string;
  tagline: string;
  description: string;
  amenities_highlight: string[];
  sleeping_arrangements: SleepingArrangement[];
  location: CabinLocation;
}

// 3. Apply the interface to your data
export const CabinData: Cabin = {
  cabin_id: "AOAP-RLC-01",
  title: "AOAP's Rustic Lakeside Cabin",
  tagline: "A modern getaway designed for comfort and adventure.",
  description:
    "Escape to AOAP's Rustic Lakeside Cabin — a modern getaway designed for comfort and adventure. Enjoy breathtaking lake views, morning coffee on your private deck, and direct access to trails and recreation. Each cabin is equipped with a cozy living space, kitchenette, outdoor firepit, and BBQ grill. Perfect for families, couples, or solo explorers seeking nature without compromising comfort.",
  amenities_highlight: ["Outdoor Firepit", "BBQ Grill"],
  sleeping_arrangements: [
    {
      id: "001",
      room_name: "Bedroom 1",
      bed_type: "1 King size Bed",
      image_url: cabinImage1,
      description: "Spacious master bedroom with premium linens.",
    },
    {
      id: "002",
      room_name: "Bed side space",
      bed_type: "1 King size Bed",
      image_url: cabinImage2,
      description: "En-suite vanity area and convenient bedside access.",
    },
    {
      id: "003",
      room_name: "Common Space",
      bed_type: "1 King size Bed",
      image_url: cabinImage3,
      description: "Additional sleeping area or seating.",
    },
  ],
  location: {
    type: "Lakeside",
    access: "Trail and Water access",
  },
};
