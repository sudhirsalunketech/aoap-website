"use client";

import { useEffect, useRef, useState } from "react";

let allSpotsOpen = false; // ✅ ONLY ADDITION

interface GlobalSlide {
  src: string;
  label?: string;
}

interface PinProps {
  left: string;
  top: string;
  label?: string;
  images: string[];
  allPins: { images: string[]; label?: string }[];
}

export default function Pin2D({ left, top, label, images, allPins }: PinProps) {
  const [hover, setHover] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const globalSlides: GlobalSlide[] = allPins.flatMap((p) =>
    p.images.map((src) => ({
      src,
      label: p.label,
    }))
  );

  // 🔹 OPEN FROM "ALL SPOTS"
  useEffect(() => {
    const openAllHandler = () => {
      if (allSpotsOpen) return; // ✅ IMPORTANT FIX

      allSpotsOpen = true;
      setIndex(0);
      setModalOpen(true);
    };

    window.addEventListener("OPEN_ALL_SPOTS", openAllHandler);
    return () => {
      window.removeEventListener("OPEN_ALL_SPOTS", openAllHandler);
    };
  }, []);

  // 🔹 Zoom circle canvas
  useEffect(() => {
    const img = new Image();
    img.src = images[0] || "/images/map/panoroma-img.jpg";

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const outputSize = 300;

      canvas.width = outputSize;
      canvas.height = outputSize;

      // Calculate aspect ratio and draw image to fill circle
      const imgAspect = img.width / img.height;
      const canvasAspect = 1;

      let drawWidth = outputSize;
      let drawHeight = outputSize;
      let drawX = 0;
      let drawY = 0;

      if (imgAspect > canvasAspect) {
        // Image is wider
        drawHeight = outputSize;
        drawWidth = outputSize * imgAspect;
        drawX = (outputSize - drawWidth) / 2;
      } else {
        // Image is taller
        drawWidth = outputSize;
        drawHeight = outputSize / imgAspect;
        drawY = (outputSize - drawHeight) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };
  }, [images, left, top]);

  const next = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIndex((i) => (i + 1) % globalSlides.length);
  };

  const prev = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIndex((i) => (i - 1 + globalSlides.length) % globalSlides.length);
  };

  return (
    <>
      {/* PIN */}
      <div
        className="absolute"
        style={{
          left,
          top,
          transform: "translate(-50%, -50%)",
          zIndex: hover ? 9999 : 1,
          cursor: "pointer",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => {
          const firstImage = images[0];

          const slideIndex = globalSlides.findIndex(
            (s) => s.src === firstImage && s.label === label
          );

          allSpotsOpen = false; // ✅ reset when pin click
          setIndex(slideIndex !== -1 ? slideIndex : 0);
          setModalOpen(true);
        }}
      >
        <div style={{ position: "relative", width: 0, height: 0 }}>
          {hover && label && (
            <div
              style={{
                position: "absolute",
                bottom: "95px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "white",
                color: "black",
                padding: "4px 10px",
                fontSize: "12px",
                borderRadius: "6px",
                whiteSpace: "nowrap",
                fontWeight: "bold",
                zIndex: 999,
              }}
            >
              {label}
            </div>
          )}

          {/* ZOOM CIRCLE */}
          <div
            className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16"
            style={{
              position: "absolute",
              top: "-60px",
              left: "50%",
              transform: `translateX(-50%) scale(${hover ? 1.9 : 1})`,
              borderRadius: "50%",
              overflow: "hidden",
              background: "white",
              boxShadow: "0 0 0 2px white",
              transition: "transform 0.2s ease",
              zIndex: 20,
            }}
          >
            <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
          </div>

          {/* LINE */}
          <div
            className="top-[-23px] lg:top-[-1px] h-7 md:h-10 lg:h-12"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              width: 2,
              background: "white",
              zIndex: 5,
            }}
          />
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
            padding: "20px",
          }}
        >
          {/* ❌ CLOSE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              allSpotsOpen = false; // ✅ KEY FIX
              setModalOpen(false);
            }}
            style={{
              position: "absolute",
              top: "20px",
              right: "13px",
              background: "white",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "14px",
              padding: "0px 6px",
            }}
          >
            ✕
          </button>

          <div style={{ position: "relative" }}>
            <button
              onClick={prev}
              style={{
                position: "absolute",
                left: "-50px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "40px",
                color: "white",
                background: "transparent",
                border: "none",
              }}
            >
              ‹
            </button>

            <img
              src={globalSlides[index].src}
              className="!max-h-[130px] sm:!max-h-[50vh]"
              style={{
                width: "56vw",
                maxHeight: "50vh",
                objectFit: "contain",
                borderRadius: "8px",
              }}
            />

            <button
              onClick={next}
              style={{
                position: "absolute",
                right: "-50px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "40px",
                color: "white",
                background: "transparent",
                border: "none",
              }}
            >
              ›
            </button>
          </div>

          <div
            className="text-xs sm:text-sm"
            style={{
              marginTop: "15px",
              background: "white",
              padding: "6px 14px",
              fontWeight: "bold",
              borderRadius: "6px",
            }}
          >
            {globalSlides[index].label}
          </div>
        </div>
      )}
    </>
  );
}
