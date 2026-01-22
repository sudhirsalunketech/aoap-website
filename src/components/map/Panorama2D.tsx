"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Pin2D from "./Pin2D";

interface Pin {
  label: string;
  left: string;
  top: string;
  images: string[];
}

export default function Panorama2D() {
  const [zoom, setZoom] = useState<number>(1);

  const pins: Pin[] = [
    {
      label: "ENTRANCE",
      left: "73%",
      top: "87%",
      images: ["/images/map/entrance.jpg"],
    },
    {
      label: "LODGE",
      left: "44%",
      top: "64%",
      images: ["/images/map/common-area.jpg"],
    },
    {
      label: "GO CARTS",
      left: "15%",
      top: "25%",
      images: ["/images/activities/go-karts.png"],
    },
    {
      label: "CABINS",
      left: "27%",
      top: "39%",
      images: ["/images/map/cabins.png"],
    },
    {
      label: "RC TRACK",
      left: "35%",
      top: "27%",
      images: ["/images/map/rc-track.png"],
    },
    {
      label: "POOL",
      left: "45%",
      top: "35%",
      images: ["/images/map/pool.jpg"],
    },
    {
      label: "SHORT COURSE",
      left: "44%",
      top: "22%",
      images: ["/images/map/track.jpg"],
    },
    {
      label: "PAVILION",
      left: "50%",
      top: "42%",
      images: ["/images/map/pavillion.jpeg"],
    },
    {
      label: "FIGURE 8 COURSE",
      left: "55%",
      top: "30%",
      images: ["/images/map/figure-8-course.png"],
    },
    {
      label: "ORION'S BELT",
      left: "64%",
      top: "23%",
      images: ["/images/map/orions-belt.png"],
    },
    {
      label: "DRAG STRIP",
      left: "80%",
      top: "20%",
      images: ["/images/map/drag-strip.jpg"],
    },
    // {
    //   label: "TRAILS",
    //   left: "80%",
    //   top: "36%",
    //   images: ["/images/map/trails.jpeg"],
    // },
  ];

  useEffect(() => {
    pins.forEach((pin) =>
      pin.images.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      })
    );
  }, []);

  return (
    <section className="relative">
      <h3 className="text-center z-10 text-[var(--brand-black)] absolute top-15 left-1/2 -translate-x-1/2">
        Explore our Park!
      </h3>
      {/* 🔴 FIX HERE: overflow-visible */}
      <div className="mt-8 relative w-full flex justify-center overflow-visible">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
            transition: "transform 0.15s ease-out",
          }}
          className="relative lg:w-[100%]"
        >
          <Image
            src="/images/map/park-map.jpg"
            width={2000}
            height={900}
            alt="AOA Park Map 3D Walkthrough"
            className="w-full h-[400px] md:h-auto pointer-events-none object-contain relative"
          />

          {/* PINS */}
          {pins.map((p, i) => (
            <Pin2D key={i} {...p} allPins={pins} />
          ))}

          {/* ALL SPOTS BUTTON */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent("OPEN_ALL_SPOTS"));
              }}
              className="flex items-center gap-2 md:gap-3 bg-white/90 px-2 py-1 sm:px-4 sm:py-2 rounded-t-lg"
            >
              {/* ICON */}
              <div className="relative w-[16px] h-[16px] sm:w-[20px] sm:h-[20px]">
                <Image
                  src="/icons/all-category.svg"
                  alt="All Spots"
                  fill
                  className="object-contain"
                />
              </div>

              <span className="text-sm font-medium">All Spots</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
