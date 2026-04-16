import type { CarouselHighlightItem } from "@/components/common/CarouselWithDescriptionCard";
import { DINNER_MENUE_PDF } from "@/lib/constants/common";

const dinnerMenuPdfHref = `${process.env.NEXT_PUBLIC_S3_BASE_URL}/${DINNER_MENUE_PDF}`;

export const foodSections: {
  title: string;
  subtitle: string;
  description: string;
  hilightsTitle: string;
  highlights: CarouselHighlightItem[];
  images: string[];
  carouselPosition: "left" | "right";
  autoScroll: boolean;
}[] = [
  {
    title: "Continental Breakfast",
    subtitle: "Start your day the AOAP way.",
    description:
      "Wake up, fuel up, and head out. Our continental breakfast is designed for easy mornings — fresh favorites, light options, and grab-and-go staples to power your first adventure of the day.",
    hilightsTitle: "What You'll Find",
    highlights: [
      "Fresh pastries, bagels, and breads",
      "Fruit, yogurt, and seasonal options",
      "Coffee, tea, and juices",
      "Satisfying starters",
    ],
    images: [
      "/images/adventure-food-images/continental-1.webp",
      "/images/adventure-food-images/continental-2.webp",
      "/images/adventure-food-images/continental-3.webp",
      "/images/adventure-food-images/continental-breakfast.webp",
      "/images/adventure-food-images/continental-breakfast-1.webp",
      "/images/adventure-food-images/continental-breakfast-2.webp",
    ],
    carouselPosition: "left" as const,
    autoScroll: true,
  },
  {
    title: "To-Go Lunches",
    subtitle: "Made for days that don't slow down.",
    description:
      "Adventure doesn't pause for lunch — and neither do we. Our to-go lunches are packed fresh daily, whether you're heading out on the river, trail, or exploring the park.",
    hilightsTitle: "Lunch Includes",
    highlights: [
      "Fresh sandwiches, wraps, and bowls",
      "Snack packs and quick bites",
      "Fruit and hydration-friendly add-ons",
      "Easy packaging for travel",
    ],
    images: [
      "/images/adventure-food-images/to-go-lunch-1.webp",
      "/images/adventure-food-images/to-go-lunch-2.webp",
      "/images/adventure-food-images/to-go-lunch-3.webp",
      "/images/adventure-food-images/to-go-lunches.webp",
      "/images/adventure-food-images/to-go-lunches-1.webp",
      "/images/adventure-food-images/to-go-lunches-2.webp",
    ],
    carouselPosition: "right" as const,
    autoScroll: true,
  },
  {
    title: "Sit-Down Dinner (Rotating Menu)",
    subtitle: "Where adventure stories get shared.",
    description:
      "After a full day of adventure, unwind with a hearty, chef-inspired dinner. Our rotating menu highlights comfort classics, seasonal flavors, and locally inspired dishes in a relaxed, welcoming atmosphere.",
    hilightsTitle: "What to Expect",
    highlights: [
      "Rotating menu with fresh options",
      "Vegetarian-friendly choices available",
      "Family-style comfort and premium touches",
      "A warm space to unwind after the thrill",
      {
        label: "View Dinner Menu",
        href: dinnerMenuPdfHref,
      },
    ],
    images: [
      "/images/adventure-food-images/sit-down-dinner-1-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-2-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-3-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-4-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-5-v2.webp",
      "/images/adventure-food-images/sit-down-dinner-6.webp",
      "/images/adventure-food-images/sit-down-dinner-7.webp",
      "/images/adventure-food-images/sit-down-dinner-8.webp",
      "/images/adventure-food-images/sit-down-dinner-9.webp",
      "/images/adventure-food-images/sit-down-dinner-10.webp",
      "/images/adventure-food-images/sit-down-dinner-11.webp",
      "/images/adventure-food-images/sit-down-dinner-12.webp",
      "/images/adventure-food-images/sit-down-dinner-13.webp",
      "/images/adventure-food-images/sit-down-dinner-14.webp",
    ],
    carouselPosition: "left" as const,
    autoScroll: true,
  },
];

export interface foodSectionTypes {
  imageUrl: string;
  title: string;
}
const FoodSectionData = [
  {
    imageUrl: "/images/adventure-food-images/continental-breakfast.webp",
    title: "Continental Breakfast",
  },
  {
    imageUrl: "/images/adventure-food-images/to-go-lunches.webp",
    title: "To-Go Lunches",
  },
  {
    imageUrl: "/images/adventure-food-images/sit--down-dinner.webp",
    title: "Sit Down Dinner",
  },
];

export default FoodSectionData;
