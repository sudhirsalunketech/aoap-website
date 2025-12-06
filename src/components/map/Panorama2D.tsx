"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Pin2D from "./Pin2D";

export default function Panorama2D() {
  const [zoom, setZoom] = useState(1);

  // ALL PINS
  const pins = [
    {
      label: "ENTRANCE",
      left: "12%",
      top: "86%",
      images: ["/images/map/my-360-image.jpg"],
    },
    {
      label: "RV SITES",
      left: "22%",
      top: "70%",
      images: ["/images/map/my-360-image1.jpg"],
    },
    {
      label: "PAVILION",
      left: "31%",
      top: "60%",
      images: ["/images/map/my-360-image.jpg"],
    },
    {
      label: "COMMON AREA",
      left: "44%",
      top: "76%",
      images: ["/images/map/my-360-image1.jpg"],
    },
    {
      label: "CABINS",
      left: "43%",
      top: "35%",
      images: ["/images/map/my-360-image.jpg"],
    },
    {
      label: "POOL",
      left: "55%",
      top: "50%",
      images: ["/images/map/my-360-image1.jpg"],
    },
    {
      label: "TRAILS",
      left: "63%",
      top: "41%",
      images: ["/images/map/my-360-image.jpg"],
    },
    {
      label: "TRAILS",
      left: "68%",
      top: "40%",
      images: ["/images/map/my-360-image1.jpg"],
    },
    {
      label: "TRACK",
      left: "74%",
      top: "62%",
      images: ["/images/map/my-360-image.jpg"],
    },
    {
      label: "DRY CAMPING",
      left: "82%",
      top: "48%",
      images: ["/images/map/my-360-image1.jpg"],
    },
  ];

  // PRELOAD all images for fast loading
  useEffect(() => {
    pins.forEach((pin) => {
      pin.images.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    });
  }, []);

  //   const handleWheel = (e: React.WheelEvent) => {
  //     e.preventDefault();
  //     let newZoom = zoom + (e.deltaY < 0 ? 0.1 : -0.1);
  //     newZoom = Math.min(3, Math.max(1, newZoom));
  //     setZoom(newZoom);
  //   };

  return (
    <>
      <section>
        <h3 className="text-center">Take the 3D Walkthrough Tour</h3>
        <div
          className="mt-8 relative w-full flex justify-center overflow-hidden"
          //   onWheel={handleWheel}
        >
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "center center",
              transition: "transform 0.15s ease-out",
            }}
            className="relative lg:w-[100%]"
          >
            {/* <Image
              alt="AOA Park Map"
              className=""
              src="/images/map/map-top-edge.png"
              width={2000}
              height={900}
            /> */}
            <Image
              src="/images/map/panoroma-img.jpg"
              width={2000}
              height={900}
              alt="AOA Park Map 3D Walkthrough"
              className="w-full h-auto pointer-events-none"
            />

            {pins.map((p, i) => (
              <Pin2D key={i} {...p} allPins={pins} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
