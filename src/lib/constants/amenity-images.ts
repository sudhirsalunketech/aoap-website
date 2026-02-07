import { Media } from "@/components/amenities/mediaCarousel";

export const AMENITY_IMAGES: Record<string, Media[]> = {
  /* ✅ Resort Pool */
  /* ✅ Resort Pool */
  "resort-pool": [
    {
      src: "/images/amenities-images/resort-pool-1.jpg",
      type: "image" as const,
      alt: "Resort pool view",
    },
    {
      src: "/images/amenities-images/resort-pool-2.jpg",
      type: "image" as const,
      alt: "Resort pool area",
    },
    {
      src: "/images/amenities-images/resort-pool-3.jpg",
      type: "image" as const,
      alt: "Guests enjoying the pool",
    },
    {
      src: "/images/amenities-images/resort-pool-4.jpg",
      type: "image" as const,
      alt: "Poolside relaxation",
    },
    {
      src: "/images/amenities-images/resort-pool-4.png",
      type: "image" as const,
      alt: "Resort pool complex",
    },
  ],

  /* ✅ Pavilion */
  pavilion: [
    {
      src: "/images/map/pavillion.jpeg",
      type: "image" as const,
      alt: "Pavilion",
    },
    {
      src: "/images/map/pavilion-1.jpg",
      type: "image" as const,
      alt: "Pavilion venue",
    },
    {
      src: "/images/map/pavilion-3.jpg",
      type: "image" as const,
      alt: "Event space",
    },
    {
      src: "/images/amenities-images/pavillion.jpg",
      type: "image" as const,
      alt: "Pavilion venue",
    },
  ],

  /* ✅ Trails / Creeks */
  trails: [
    {
      src: "/images/map/orions-belt.png",
      type: "image" as const,
      alt: "Nature trail",
    },
    {
      src: "/images/map/orions-belt.jpg",
      type: "image" as const,
      alt: "Scenic trail",
    },
  ],

  /* ✅ Race Tracks (using Tracks folder) */
  "race-tracks": [
    {
      src: "/images/map/track.jpg",
      type: "image" as const,
      alt: "Race track",
    },
    {
      src: "/images/map/short-course-1.jpg",
      type: "image" as const,
      alt: "Short course",
    },
    {
      src: "/images/map/short-course-2.jpg",
      type: "image" as const,
      alt: "Track action",
    },
  ],

  /* ✅ RC Track */
  "rc-track": [
    {
      src: "/images/map/rc-track.png",
      type: "image" as const,
      alt: "RC track",
    },
    {
      src: "/images/map/rc-track-1.png",
      type: "image" as const,
      alt: "RC racing",
    },
  ],

  /* ✅ Lodge Restaurant & Bar (using Lodge images) */
  restaurant: [
    {
      src: "/images/map/common-area.jpg",
      type: "image" as const,
      alt: "Lodge interior",
    },
    {
      src: "/images/map/lodge-1.jpg",
      type: "image" as const,
      alt: "Lodge dining area",
    },
    {
      src: "/images/map/lodge-2.jpg",
      type: "image" as const,
      alt: "Restaurant space",
    },
    {
      src: "/images/amenities-images/lodge-3.jpg",
      type: "image" as const,
      alt: "Lodge restaurant interior",
    },
    {
      src: "/images/amenities-images/lodge-4.jpg",
      type: "image" as const,
      alt: "Lodge bar and seating area",
    },
    {
      src: "/images/amenities-images/lodge-5.jpg",
      type: "image" as const,
      alt: "Lodge dining ambiance",
    },
    {
      src: "/images/amenities-images/lodge-6.jpg",
      type: "image" as const,
      alt: "Lodge restaurant view",
    },
  ],
};
