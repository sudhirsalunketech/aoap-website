// "use client";
// import HeroHeader from "@/components/common/HeroHeader";
// import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
// import Image from "next/image";
// import { useState } from "react";
// import Link from "next/link";
// import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";

// type Pin = {
//   label: string;
//   left: string;
//   top: string;
//   slug: string;
//   image: string;
//   category: string;
// };
// const pins: Pin[] = [
//   {
//     label: "Go Carts",
//     category: "Go Carts",
//     left: "26%",
//     top: "17%",
//     slug: "go-carts",
//     image: "/images/dropdown-section-images/stay/dry-cabin.png",
//   },
//   {
//     label: "Trails",
//     category: "Trails",
//     left: "19%",
//     top: "36%",
//     slug: "trails",
//     image: "/images/invest-with-us-images/atv-utv-trails.png",
//   },
//   {
//     label: "RC Track",
//     category: "RC Track",
//     left: "35%",
//     top: "50%",
//     slug: "rc-track",
//     image: "/images/invest-with-us-images/custom-rc-tracks.png",
//   },
//   {
//     label: "Short Course",
//     category: "Short Course",
//     left: "50%",
//     top: "40%",
//     slug: "short-course",
//     image: "/images/invest-with-us-images/all-race-tracks.png",
//   },
//   {
//     label: "Pool Complex",
//     category: "Pool Complex",
//     left: "29%",
//     top: "61%",
//     slug: "pool-complex",
//     image: "/images/amenities/resort-pool.png",
//   },
//   {
//     label: "Cabin Area",
//     category: "Cabin Area",
//     left: "17%",
//     top: "70%",
//     slug: "cabin-area",
//     image: "/images/dropdown-section-images/stay/dry-cabin.png",
//   },
//   {
//     label: "Figure 8 Course",
//     category: "Figure 8 Course",
//     left: "38%",
//     top: "70%",
//     slug: "figure-8-course",
//     image: "/images/invest-with-us-images/all-race-tracks.png",
//   },
//   {
//     label: "Orion’s Belt",
//     category: "Orion’s Belt",
//     left: "58%",
//     top: "64%",
//     slug: "orions-belt",
//     image: "/images/career-page-images/off-road-racing-buggy.png",
//   },
//   {
//     label: "Boulder Alley",
//     category: "Boulder Alley",
//     left: "70%",
//     top: "75%",
//     slug: "boulder-alley",
//     image: "/images/invest-with-us-images/drag-strip.png",
//   },
//   {
//     label: "Drag Strip",
//     category: "Drag Strip",
//     left: "65%",
//     top: "88%",
//     slug: "drag-strip",
//     image: "/images/invest-with-us-images/drag-strip.png",
//   },
//   {
//     label: "Pavilion",
//     category: "Pavilion",
//     left: "30%",
//     top: "78%",
//     slug: "pavilion",
//     image: "/images/invest-with-us-images/pavillion-and-garden.png",
//   },
//   {
//     label: "The Lodge",
//     category: "The Lodge",
//     left: "20%",
//     top: "85%",
//     slug: "lodge",
//     image: "/images/invest-with-us-images/lodge-restaurant.png",
//   },
//   {
//     label: "The Lake House",
//     category: "The Lake House",
//     left: "82%",
//     top: "80%",
//     slug: "lake-house",
//     image: "/images/invest-with-us-images/creeks-and-springs.png",
//   },
//   {
//     label: "Entrance",
//     category: "Entrance",
//     left: "5%",
//     top: "95%",
//     slug: "entrance",
//     image: "/images/map/entrance.jpg",
//   },
// ];

// type FAQ = { q: string; a: string };
// const FAQS: FAQ[] = [
//   {
//     q: "Where can I get a map of the resort and trail systems?",
//     a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
//   },
//   {
//     q: "Are the trails marked and rated for difficulty?",
//     a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
//   },
//   {
//     q: "How far is the pool complex from the Main Lodge?",
//     a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
//   },
//   {
//     q: "How is the WiFi and cell service at the resort?",
//     a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
//   },
// ];

// function FAQSection({ id, faqs }: { id: string; faqs: FAQ[] }) {
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const toggle = (i: number) => {
//     setOpenIndex(openIndex === i ? null : i);
//   };

//   return (
//     <section id={id} className="max-w-[1140px] mx-auto mt-[120px] px-6">
//       {/* Title */}
//       <div className="text-center mb-[48px]">
//         <h2 className="text-[36px] font-semibold text-[#2A2A2A]">
//           Frequently Asked Questions
//         </h2>
//         <p className="text-[14px] text-[#6B7280] mt-1">
//           We’ve got all your answers
//         </p>
//       </div>

//       <div className="space-y-[20px]">
//         {faqs.map((f, i) => {
//           const isOpen = openIndex === i;

//           return (
//             <div
//               key={i}
//               className="bg-[#FFF4E8] rounded-[14px] px-6 py-5 shadow-sm"
//             >
//               {/* Question Row */}
//               <div
//                 className="flex items-center justify-between cursor-pointer"
//                 onClick={() => toggle(i)}
//               >
//                 <div className="flex items-center gap-4">
//                   <Image
//                     src="/images/maps-and-directions-images/help-question.png"
//                     alt="Question"
//                     width={24}
//                     height={24}
//                   />
//                   <p className="text-[15px] font-semibold text-[#2A2A2A]">
//                     {f.q}
//                   </p>
//                 </div>

//                 <Image
//                   src="/images/maps-and-directions-images/add-icon-faq.png"
//                   alt="Toggle"
//                   width={28}
//                   height={28}
//                   className={`transition-transform duration-300 ${
//                     isOpen ? "rotate-45" : ""
//                   }`}
//                 />
//               </div>

//               {/* Answer */}
//               {isOpen && (
//                 <p className="mt-4 pl-[40px] text-[14px] leading-[1.7] text-[#4B5563]">
//                   {f.a}
//                 </p>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }
// const CATEGORY_COLORS: Record<string, string> = {
//   "Go Carts": "#2F4FA8",
//   Trails: "#6B8E4E",
//   "RC Track": "#B23A2E",
//   "Short Course": "#000000",
//   "Pool Complex": "#2E86C1",
//   "Cabin Area": "#F1C40F",
//   "Figure 8 Course": "#000000",
//   "Orion’s Belt": "#000000",
//   "Boulder Alley": "#000000",
//   "Drag Strip": "#000000",
//   Pavilion: "#5B3FA3",
//   "The Lodge": "#C0392B",
//   "The Lake House": "#6BB7E8",
//   Entrance: "#2E7D32",
// };

// export default function MapsPage() {
//   const [activePin, setActivePin] = useState<Pin | null>(null);
//   const [activeFilter, setActiveFilter] = useState<string>("All");
//   const filters = [
//     { label: "All", icon: "/images/svg/grid-view.svg" },
//     {
//       label: "Go Carts",
//       icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
//     },
//     {
//       label: "Trails",
//       icon: "/images/maps-and-directions-images/trails-icon.png",
//     },
//     {
//       label: "RC Track",
//       icon: "/images/maps-and-directions-images/race-track-icon.png",
//     },
//     {
//       label: "Short Course",
//       icon: "/images/maps-and-directions-images/race-track-icon.png",
//     },
//     {
//       label: "Pool Complex",
//       icon: "/images/maps-and-directions-images/pool-icon.png",
//     },
//     {
//       label: "Cabin Area",
//       icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
//     },
//     {
//       label: "Figure 8 Course",
//       icon: "/images/maps-and-directions-images/race-track-icon.png",
//     },
//     {
//       label: "Orion’s Belt",
//       icon: "/images/maps-and-directions-images/race-track-icon.png",
//     },
//     {
//       label: "Boulder Alley",
//       icon: "/images/maps-and-directions-images/race-track-icon.png",
//     },
//     {
//       label: "Drag Strip",
//       icon: "/images/maps-and-directions-images/race-track-icon.png",
//     },
//     {
//       label: "Pavilion",
//       icon: "/images/maps-and-directions-images/pavillion-icon.png",
//     },
//     {
//       label: "The Lodge",
//       icon: "/images/maps-and-directions-images/lakehouse-icon.png",
//     },
//     {
//       label: "The Lake House",
//       icon: "/images/maps-and-directions-images/lakehouse-icon.png",
//     },
//     {
//       label: "Entrance",
//       icon: "/images/maps-and-directions-images/park-icon.png",
//     },
//   ];

//   return (
//     <main>
//       <HeroHeaderV2
//         bgImage="/images/maps-and-directions-images/hero-bg.png"
//         vectorText="Maps & Directions"
//         heading="Navigate Your Adventure with Ease!"
//         description="Get a glimpse of everything our resort has to offer with our detailed map. Discover nearby attractions, dining spots, and key amenities to plan your perfect adventure. Whether you’re finding your way or picking the ideal spot to stay, we’ve got you covered!"
//       />

//       <section
//         className="relative w-full pt-[120px] pb-[50px] -mt-[120px] overflow-hidden px-6 md:px-10 lg:px-16"
//         style={{
//           backgroundImage:
//             "url('/images/maps-and-directions-images/main-bg.png')",
//           backgroundRepeat: "repeat",
//           backgroundSize: "600px",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="relative max-w-[1300px] mx-auto px-4 md:px-6">
//           {/* Title */}
//           <h2 className="text-center text-[36px] font-semibold text-[#2A2A2A] mb-10">
//             Explore the Park, One Path at a Time
//           </h2>

//           <div className="relative flex gap-6  bg-transparent">
//             {/* LEFT FILTER PANEL */}
//             <div className="w-[260px] space-y-3">
//               <p className="font-semibold text-[14px] text-[#111827] mb-3">
//                 Filters
//               </p>

//               {filters.map(({ label, icon }) => {
//                 const active = activeFilter === label;

//                 return (
//                   <button
//                     key={label}
//                     onClick={() => setActiveFilter(label)}
//                     className={`w-full flex items-center gap-2 px-3 py-[5px] rounded-[8px] text-[12px] border transition
//         ${
//           active
//             ? "bg-[#2D7FF9] border-[#2D7FF9] text-white shadow-sm"
//             : "bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]"
//         }
//       `}
//                   >
//                     <span
//                       className={`w-5 h-5 flex items-center justify-center rounded-[5px] ${active ? "bg-white/20" : "bg-[#F3F4F6]"}`}
//                     >
//                       <Image src={icon} alt={label} width={14} height={14} />
//                     </span>
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* MAP AREA */}
//             <div className="relative flex-1">
//               {/* <div className="relative flex-1  overflow-hidden shadow-xl"> */}
//               <div className="relative flex-1 overflow-visible ">
//                 {/* REQUIRED height wrapper for next/image fill */}
//                 <div className="relative w-full h-[800px] overflow-hidden bg-transparent">
//                   <Image
//                     src="/images/maps-and-directions-images/bottom-map-border.png"
//                     alt=""
//                     width={1400}
//                     height={120}
//                     className="absolute top-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
//                   />

//                   {/* Background Map */}
//                   <Image
//                     src="/images/maps-and-directions-images/final-map.png"
//                     alt="AOAP Resort Map"
//                     fill
//                     className="object"
//                     priority
//                   />

//                   <Image
//                     src="/images/maps-and-directions-images/top-map-border.png"
//                     alt=""
//                     width={1400}
//                     height={20}
//                     className="absolute bottom-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
//                   />

//                   {/* Map Pins */}
//                   {pins
//                     .filter(
//                       (pin) =>
//                         activeFilter === "All" || pin.category === activeFilter
//                     )
//                     .map((pin, i) => {
//                       const isBottom = parseFloat(pin.top) > 60;
//                       const isActive = activePin?.label === pin.label;
//                       const color = CATEGORY_COLORS[pin.category] || "#000";
//                       const isRight = parseFloat(pin.left) > 70; // 70% = near right side

//                       return (
//                         <div
//                           key={i}
//                           className={`absolute ${isActive ? "z-[9999]" : "z-10"}`}
//                           style={{
//                             left: pin.left,
//                             top: pin.top,
//                             transform: "translate(-50%, -100%)",
//                           }}
//                         >
//                           <div className="relative flex flex-col items-center">
//                             {/* Pin */}
//                             <div
//                               className="relative w-10 h-10 flex items-center justify-center cursor-pointer"
//                               onClick={() =>
//                                 setActivePin(isActive ? null : pin)
//                               }
//                             >
//                               <div
//                                 className="absolute w-12 h-12 rounded-full blur-2xl"
//                                 style={{ backgroundColor: `${color}66` }}
//                               />

//                               <div className="absolute w-10 h-10 rounded-full border-2 border-[#2EE6A6]/60 animate-ping" />
//                               <Image
//                                 src="/icons/location.svg"
//                                 alt={pin.label}
//                                 width={26}
//                                 height={26}
//                                 className="relative z-10 brightness-0 invert drop-shadow-[0_0_12px_#2EE6A6]"
//                               />
//                             </div>

//                             <div
//                               onClick={() =>
//                                 setActivePin(isActive ? null : pin)
//                               }
//                               className={`mt-1 text-white text-sm font-medium px-4 py-1.5 rounded-full cursor-pointer transition
//   ${isActive ? "opacity-0" : "opacity-100"}`}
//                               style={{
//                                 backgroundColor: color,
//                                 boxShadow: `0 10px 25px ${color}55`,
//                               }}
//                             >
//                               {pin.label}
//                             </div>

//                             {/* Smart popup */}
//                             {isActive && (
//                               <div
//                                 className={`absolute w-[280px]
//   ${isBottom ? "bottom-[6px]" : "top-[6px]"}
//   ${isRight ? "right-[75px]" : "left-[75px]"}
//   bg-[#0B0F14]/85 backdrop-blur-xl
//   border border-white/10 rounded-[16px]
//   shadow-[0_20px_60px_rgba(0,0,0,0.8)]
//   z-[99999] overflow-hidden`}
//                               >
//                                 <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
//                                   <p className="text-sm font-semibold text-white">
//                                     {pin.label}
//                                   </p>
//                                   <button
//                                     onClick={() => setActivePin(null)}
//                                     className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/10 transition"
//                                   >
//                                     <Image
//                                       src="/images/maps-and-directions-images/close.png"
//                                       alt="Close"
//                                       width={24}
//                                       height={24}
//                                       className="brightness-0 invert opacity-90 hover:opacity-100 transition"
//                                     />
//                                   </button>
//                                 </div>

//                                 <Image
//                                   src={pin.image}
//                                   alt={pin.label}
//                                   width={280}
//                                   height={140}
//                                   className="w-full h-[140px] object-cover border-b border-white/10"
//                                 />

//                                 <div className="p-3">
//                                   <p className="text-[11px] text-white/60 font-semibold mb-1">
//                                     AMENITIES
//                                   </p>
//                                   <p className="text-sm text-white/80 mb-3">
//                                     Explore {pin.label} inside the park.
//                                   </p>
//                                   <Link
//                                     href={`/amenities/${pin.slug}`}
//                                     className="text-[#3FA9FF] text-sm font-semibold hover:text-white transition"
//                                   >
//                                     View Details →
//                                   </Link>
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       );
//                     })}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="map" className="mt-[90px] mb-[40px] text-center">
//         <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
//           Find Us on the Map – Your Adventure Awaits!
//         </h2>

//         <div className="flex justify-center w-full">
//           <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
//         <iframe
//   src="https://www.google.com/maps?q=America's+Outdoor+Adventure+Park&output=embed"
//   className="w-full h-[420px] md:h-[480px] border-0"
//   loading="lazy"
//   referrerPolicy="no-referrer-when-downgrade"
// />

//           </div>
//         </div>
//       </section>
//       <FAQSection id="faq" faqs={FAQS} />
//       <ScenicFooterBlock />
//     </main>
//   );
// }

"use client";
import HeroHeader from "@/components/common/HeroHeader";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";

type Pin = {
  label: string;
  left: string;
  top: string;
  slug: string;
  image: string;
  category: string;
};
const pins: Pin[] = [
  {
    label: "Go Carts",
    category: "Go Carts",
    left: "26%",
    top: "17%",
    slug: "go-carts",
    image: "/images/dropdown-section-images/stay/dry-cabin.png",
  },
  {
    label: "Trails",
    category: "Trails",
    left: "19%",
    top: "36%",
    slug: "trails",
    image: "/images/invest-with-us-images/atv-utv-trails.png",
  },
  {
    label: "RC Track",
    category: "RC Track",
    left: "35%",
    top: "50%",
    slug: "rc-track",
    image: "/images/invest-with-us-images/custom-rc-tracks.png",
  },
  {
    label: "Short Course",
    category: "Short Course",
    left: "50%",
    top: "40%",
    slug: "short-course",
    image: "/images/invest-with-us-images/all-race-tracks.png",
  },
  {
    label: "Pool Complex",
    category: "Pool Complex",
    left: "29%",
    top: "61%",
    slug: "pool-complex",
    image: "/images/amenities/resort-pool.png",
  },
  {
    label: "Cabin Area",
    category: "Cabin Area",
    left: "17%",
    top: "70%",
    slug: "cabin-area",
    image: "/images/dropdown-section-images/stay/dry-cabin.png",
  },
  {
    label: "Figure 8 Course",
    category: "Figure 8 Course",
    left: "38%",
    top: "70%",
    slug: "figure-8-course",
    image: "/images/invest-with-us-images/all-race-tracks.png",
  },
  {
    label: "Orion’s Belt",
    category: "Orion’s Belt",
    left: "58%",
    top: "64%",
    slug: "orions-belt",
    image: "/images/career-page-images/off-road-racing-buggy.png",
  },
  {
    label: "Boulder Alley",
    category: "Boulder Alley",
    left: "70%",
    top: "75%",
    slug: "boulder-alley",
    image: "/images/invest-with-us-images/drag-strip.png",
  },
  {
    label: "Drag Strip",
    category: "Drag Strip",
    left: "65%",
    top: "88%",
    slug: "drag-strip",
    image: "/images/invest-with-us-images/drag-strip.png",
  },
  {
    label: "Pavilion",
    category: "Pavilion",
    left: "30%",
    top: "78%",
    slug: "pavilion",
    image: "/images/invest-with-us-images/pavillion-and-garden.png",
  },
  {
    label: "The Lodge",
    category: "The Lodge",
    left: "20%",
    top: "85%",
    slug: "lodge",
    image: "/images/invest-with-us-images/lodge-restaurant.png",
  },
  {
    label: "The Lake House",
    category: "The Lake House",
    left: "82%",
    top: "80%",
    slug: "lake-house",
    image: "/images/invest-with-us-images/creeks-and-springs.png",
  },
  {
    label: "Entrance",
    category: "Entrance",
    left: "5%",
    top: "95%",
    slug: "entrance",
    image: "/images/map/entrance.jpg",
  },
];

type FAQ = { q: string; a: string };
const FAQS: FAQ[] = [
  {
    q: "Where can I get a map of the resort and trail systems?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
  {
    q: "Are the trails marked and rated for difficulty?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
  {
    q: "How far is the pool complex from the Main Lodge?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
  {
    q: "How is the WiFi and cell service at the resort?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quisnostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magnaaliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temporincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  },
];

function FAQSection({ id, faqs }: { id: string; faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id={id} className="max-w-[1140px] mx-auto mt-[120px] px-6">
      {/* Title */}
      <div className="text-center mb-[48px]">
        <h2 className="text-[36px] font-semibold text-[#2A2A2A]">
          Frequently Asked Questions
        </h2>
        <p className="text-[14px] text-[#6B7280] mt-1">
          We’ve got all your answers
        </p>
      </div>

      <div className="space-y-[20px]">
        {faqs.map((f, i) => {
          const isOpen = openIndex === i;

          return (
            <div
              key={i}
              className="bg-[#FFF4E8] rounded-[14px] px-6 py-5 shadow-sm"
            >
              {/* Question Row */}
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggle(i)}
              >
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/maps-and-directions-images/help-question.png"
                    alt="Question"
                    width={24}
                    height={24}
                  />
                  <p className="text-[15px] font-semibold text-[#2A2A2A]">
                    {f.q}
                  </p>
                </div>

                <Image
                  src="/images/maps-and-directions-images/add-icon-faq.png"
                  alt="Toggle"
                  width={28}
                  height={28}
                  className={`transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </div>

              {/* Answer */}
              {isOpen && (
                <p className="mt-4 pl-[40px] text-[14px] leading-[1.7] text-[#4B5563]">
                  {f.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
const CATEGORY_COLORS: Record<string, string> = {
  "Go Carts": "#2F4FA8",
  Trails: "#6B8E4E",
  "RC Track": "#B23A2E",
  "Short Course": "#000000",
  "Pool Complex": "#2E86C1",
  "Cabin Area": "#F1C40F",
  "Figure 8 Course": "#000000",
  "Orion’s Belt": "#000000",
  "Boulder Alley": "#000000",
  "Drag Strip": "#000000",
  Pavilion: "#5B3FA3",
  "The Lodge": "#C0392B",
  "The Lake House": "#6BB7E8",
  Entrance: "#2E7D32",
};

export default function MapsPage() {
  const [activePin, setActivePin] = useState<Pin | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const filters = [
    { label: "All", icon: "/images/svg/grid-view.svg" },
    {
      label: "Go Carts",
      icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
    },
    {
      label: "Trails",
      icon: "/images/maps-and-directions-images/trails-icon.png",
    },
    {
      label: "RC Track",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Short Course",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Pool Complex",
      icon: "/images/maps-and-directions-images/pool-icon.png",
    },
    {
      label: "Cabin Area",
      icon: "/images/maps-and-directions-images/duplex-trackside-dry-cabins.png",
    },
    {
      label: "Figure 8 Course",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Orion’s Belt",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Boulder Alley",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Drag Strip",
      icon: "/images/maps-and-directions-images/race-track-icon.png",
    },
    {
      label: "Pavilion",
      icon: "/images/maps-and-directions-images/pavillion-icon.png",
    },
    {
      label: "The Lodge",
      icon: "/images/maps-and-directions-images/lakehouse-icon.png",
    },
    {
      label: "The Lake House",
      icon: "/images/maps-and-directions-images/lakehouse-icon.png",
    },
    {
      label: "Entrance",
      icon: "/images/maps-and-directions-images/park-icon.png",
    },
  ];

  return (
    <main>
      <HeroHeaderV2
        bgImage="/images/maps-and-directions-images/hero-bg.png"
        vectorText="Maps & Directions"
        heading="Navigate Your Adventure with Ease!"
        description="Get a glimpse of everything our resort has to offer with our detailed map. Discover nearby attractions, dining spots, and key amenities to plan your perfect adventure. Whether you’re finding your way or picking the ideal spot to stay, we’ve got you covered!"
      />

      <section
        className="relative w-full pt-[120px] pb-[50px] -mt-[120px] overflow-hidden px-6 md:px-10 lg:px-16"
        style={{
          backgroundImage:
            "url('/images/maps-and-directions-images/main-bg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "600px",
          backgroundPosition: "center",
        }}
      >
        <div className="relative max-w-[1300px] mx-auto px-4 md:px-6">
          {/* Title */}
          <h2 className="text-center text-[36px] font-semibold text-[#2A2A2A] mb-10">
            Explore the Park, One Path at a Time
          </h2>

          <div className="relative flex gap-6  bg-transparent">
            {/* LEFT FILTER PANEL */}
            <div className="w-[260px] space-y-3">
              <p className="font-semibold text-[14px] text-[#111827] mb-3">
                Filters
              </p>

              {filters.map(({ label, icon }) => {
                const active = activeFilter === label;

                return (
                  <button
                    key={label}
                    onClick={() => setActiveFilter(label)}
                    className={`w-full flex items-center gap-2 px-3 py-[5px] rounded-[8px] text-[12px] border transition
        ${
          active
            ? "bg-[#2D7FF9] border-[#2D7FF9] text-white shadow-sm"
            : "bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]"
        }
      `}
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center rounded-[5px] ${active ? "bg-white/20" : "bg-[#F3F4F6]"}`}
                    >
                      <Image src={icon} alt={label} width={14} height={14} />
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>

            {/* MAP AREA */}
            <div className="relative flex-1">
              {/* <div className="relative flex-1  overflow-hidden shadow-xl"> */}
              <div className="relative flex-1 overflow-visible ">
                {/* REQUIRED height wrapper for next/image fill */}
                <div className="relative w-full h-[800px] overflow-hidden bg-transparent">
                  <Image
                    src="/images/maps-and-directions-images/bottom-map-border.png"
                    alt=""
                    width={1400}
                    height={120}
                    className="absolute top-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                  />

                  {/* Background Map */}
                  <Image
                    src="/images/maps-and-directions-images/final-map.png"
                    alt="AOAP Resort Map"
                    fill
                    className="object"
                    priority
                  />

                  <Image
                    src="/images/maps-and-directions-images/top-map-border.png"
                    alt=""
                    width={1400}
                    height={20}
                    className="absolute bottom-0 left-0 w-full h-auto z-30 overflow-hidden pointer-events-none"
                  />

                  {/* Map Pins */}
                  {pins
                    .filter(
                      (pin) =>
                        activeFilter === "All" || pin.category === activeFilter
                    )
                    .map((pin, i) => {
                      const isBottom = parseFloat(pin.top) > 60;
                      const isActive = activePin?.label === pin.label;
                      const color = CATEGORY_COLORS[pin.category] || "#000";
                      const isRight = parseFloat(pin.left) > 70; // 70% = near right side

                      return (
                        <div
                          key={i}
                          className={`absolute ${isActive ? "z-[9999]" : "z-10"}`}
                          style={{
                            left: pin.left,
                            top: pin.top,
                            transform: "translate(-50%, -100%)",
                          }}
                        >
                          <div className="relative flex flex-col items-center">
                            {/* Pin */}
                            <div
                              className="relative w-10 h-10 flex items-center justify-center cursor-pointer"
                              onClick={() =>
                                setActivePin(isActive ? null : pin)
                              }
                            >
                              <div
                                className="absolute w-12 h-12 rounded-full blur-2xl"
                                style={{ backgroundColor: `${color}66` }}
                              />

                              <div className="absolute w-10 h-10 rounded-full border-2 border-[#2EE6A6]/60 animate-ping" />
                              <Image
                                src="/icons/location.svg"
                                alt={pin.label}
                                width={26}
                                height={26}
                                className="relative z-10 brightness-0 invert drop-shadow-[0_0_12px_#2EE6A6]"
                              />
                            </div>

                            <div
                              onClick={() =>
                                setActivePin(isActive ? null : pin)
                              }
                              className={`mt-1 text-white text-sm font-medium px-4 py-1.5 rounded-full cursor-pointer transition
  ${isActive ? "opacity-0" : "opacity-100"}`}
                              style={{
                                backgroundColor: color,
                                boxShadow: `0 10px 25px ${color}55`,
                              }}
                            >
                              {pin.label}
                            </div>

                            {/* Smart popup */}
                            {isActive && (
                              <div
                                className={`absolute w-[280px]
  ${isBottom ? "bottom-[6px]" : "top-[6px]"}
  ${isRight ? "right-[75px]" : "left-[75px]"}
  bg-[#0B0F14]/85 backdrop-blur-xl
  border border-white/10 rounded-[16px]
  shadow-[0_20px_60px_rgba(0,0,0,0.8)]
  z-[99999] overflow-hidden`}
                              >
                                <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
                                  <p className="text-sm font-semibold text-white">
                                    {pin.label}
                                  </p>
                                  <button
                                    onClick={() => setActivePin(null)}
                                    className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/10 transition"
                                  >
                                    <Image
                                      src="/images/maps-and-directions-images/close.png"
                                      alt="Close"
                                      width={24}
                                      height={24}
                                      className="brightness-0 invert opacity-90 hover:opacity-100 transition"
                                    />
                                  </button>
                                </div>

                                <Image
                                  src={pin.image}
                                  alt={pin.label}
                                  width={280}
                                  height={140}
                                  className="w-full h-[140px] object-cover border-b border-white/10"
                                />

                                <div className="p-3">
                                  <p className="text-[11px] text-white/60 font-semibold mb-1">
                                    AMENITIES
                                  </p>
                                  <p className="text-sm text-white/80 mb-3">
                                    Explore {pin.label} inside the park.
                                  </p>
                                  <Link
                                    href={`/amenities/${pin.slug}`}
                                    className="text-[#3FA9FF] text-sm font-semibold hover:text-white transition"
                                  >
                                    View Details →
                                  </Link>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="map" className="mt-[90px] mb-[40px] text-center">
        <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
            <iframe
              title="America’s Outdoor Adventure Park location map"
              src="https://www.google.com/maps?ll=36.4393338,-94.8074205&z=15&output=embed"
              className="w-full h-[300px] sm:h-[380px] md:h-[480px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="bg-white text-center py-5 border-t border-[#E5E7EB]">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=36.4393338,-94.8074205"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D7FF9] text-white text-sm font-semibold hover:bg-[#1f65cc] transition"
              >
                <span>Get Directions</span>
                <Image
                  src="/icons/location.svg"
                  alt="Directions"
                  width={16}
                  height={16}
                  className="brightness-0 invert"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
      <FAQSection id="faq" faqs={FAQS} />
      <ScenicFooterBlock />
    </main>
  );
}
