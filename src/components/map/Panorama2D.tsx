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
      left: "9%",
      top: "34%",
      images: ["/images/map/entrance.jpg"],
    },
    {
      label: "COMMON AREA",
      left: "20%",
      top: "32%",
      images: ["/images/map/common-area.jpg"],
    },
    {
      label: "PAVILION",
      left: "30%",
      top: "41%",
      images: ["/images/map/pavilion.jpg"],
    },
    {
      label: "CABINS",
      left: "35%",
      top: "28%",
      images: ["/images/map/cabins.png"],
    },
    {
      label: "POOL",
      left: "40%",
      top: "36%",
      images: ["/images/map/pool.jpg"],
    },
    {
      label: "TRAILS",
      left: "50%",
      top: "28%",
      images: ["/images/map/trails.jpg"],
    },
    {
      label: "Figure 8 Course",
      left: "50%",
      top: "45%",
      images: ["/images/map/track.png"],
    },
    {
      label: "Short Course",
      left: "65%",
      top: "38%",
      images: ["/images/map/track.png"],
    },
    {
      label: "Dante’s Oval",
      left: "62%",
      top: "55%",
      images: ["/images/map/track.png"],
    },
    {
      label: "boulder alley",
      left: "83%",
      top: "75%",
      images: ["/images/map/track.png"],
    },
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
    <section>
      <h3 className="text-center">Explore our Park!</h3>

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
          {/* IMAGE stays contain */}
          <Image
            src="/images/map/panoroma-img.jpg"
            width={2000}
            height={900}
            alt="AOA Park Map 3D Walkthrough"
            className="w-full h-[400px] md:h-auto pointer-events-none object-contain"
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
