export interface ParkMapPin {
  label: string;
  left: string;
  top: string;
  images: string[];
  labelPosition?: "above" | "below" | "left" | "right";
}

export const PARK_MAP_PINS: ParkMapPin[] = [
  {
    label: "ENTRANCE",
    left: "73%",
    top: "87%",
    images: ["/images/map/entrance.jpg"],
  },
  {
    label: "Animal Encounter",
    left: "60%",
    top: "83%",
    images: ["/images/activities/animal-encounter.webp"],
  },
  {
    label: "LODGE",
    left: "44%",
    top: "64%",
    images: [
      "/images/map/common-area.jpg",
      "/images/map/lodge-1.jpg",
      "/images/map/lodge-2.webp",
      "/images/map/lodge-3.jpg",
      "/images/map/entrance.jpg",
    ],
  },
  {
    label: "Go-Karts",
    left: "15%",
    top: "25%",
    images: ["/images/map/go-karting-1.webp", "/images/map/go-karting-2.webp"],
  },
  {
    label: "Bonfires & S’mores",
    left: "10%",
    top: "23%",
    images: ["/images/activities/bonfire-and-smore.webp"],
  },
  {
    label: "Archery & Axe Throwing",
    left: "13%",
    top: "18%",
    images: ["/images/activities/archery-course.webp"],
    labelPosition: "above",
  },
  {
    label: "CABINS",
    left: "27%",
    top: "39%",
    images: [
      "/images/map/cabins.png",
      "/images/stays/trackside-cabin-3.png",
      "/images/map/cabin-1.JPG",
      "/images/map/cabin-2.JPG",
      "/images/map/cabin-3.jpg",
      "/images/map/cabin-4.JPG",
      "/images/stays/trackside-cabin-5.webp",
    ],
  },
  {
    label: "Laundry Room",
    left: "38%",
    top: "38%",
    images: ["/images/amenities/laundromat.png"],
  },
  {
    label: "RC TRACK",
    left: "35%",
    top: "27%",
    images: ["/images/map/rc-track.webp", "/images/map/rc-track-1.webp"],
  },
  {
    label: "POOL",
    left: "45%",
    top: "35%",
    images: [
      "/images/map/pool.jpg",
      "/images/map/pool-1.webp",
      "/images/map/pool-2.webp",
      "/images/map/pool-3.webp",
      "/images/map/pool-4.webp",
      "/images/map/pool-5.webp",
      "/images/map/pool-6.webp",
      "/images/map/pool-7.webp",
      "/images/map/pool-8.webp",
    ],
  },
  {
    label: "SHORT COURSE",
    left: "44%",
    top: "22%",
    images: [
      "/images/map/track.jpg",
      "/images/map/short-course-1.JPG",
      "/images/map/short-course-2.JPG",
    ],
  },
  {
    label: "PAVILION",
    left: "50%",
    top: "42%",
    images: [
      "/images/map/pavillion.jpeg",
      "/images/map/pavilion-1.JPG",
      "/images/map/pavilion-3.jpg",
      "/images/map/pavilion-4.JPG",
      "/images/map/pavilion-5.jpg",
    ],
  },
  {
    label: "OUTDOOR MOVIE NIGHTS",
    left: "53%",
    top: "38%",
    images: ["/images/activities/outdoor-movie-nights.webp"],
  },
  {
    label: "Lawn Games",
    left: "53%",
    top: "43%",
    images: ["/images/activities/jumbo-lawn-games.webp"],
  },
  {
    label: "FIGURE 8 COURSE",
    left: "55%",
    top: "30%",
    images: [
      "/images/map/figure-8-course.png",
      "/images/map/figure-8-course-1.jpg",
      "/images/map/figure-8-course-2.png",
    ],
  },
  {
    label: "ORION'S BELT",
    left: "64%",
    top: "23%",
    images: ["/images/map/orions-belt.webp", "/images/map/orions-belt-2.webp"],
  },
  {
    label: "DRAG STRIP",
    left: "80%",
    top: "20%",
    images: ["/images/map/drag-strip-1.webp", "/images/map/drag-strip-2.webp"],
  },
  {
    label: "The Launch Pad",
    left: "88%",
    top: "22%",
    images: [""],
  },
];
