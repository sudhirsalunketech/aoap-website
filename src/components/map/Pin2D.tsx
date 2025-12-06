"use client";

import { useEffect, useRef, useState } from "react";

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

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Build GLOBAL carousel list (ALL IMAGES from ALL pins)
  const globalSlides = allPins.flatMap((p) =>
    p.images.map((src) => ({ src, label: p.label }))
  );

  // ZOOM circle
  useEffect(() => {
    const img = new Image();

    // ⭐ FIXED PATH (only this line changed)
    img.src = "/images/map/panoroma-img.jpg";

    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;
      const fullW = img.width;
      const fullH = img.height;

      const cropX = (parseFloat(left) / 100) * fullW;
      const cropY = (parseFloat(top) / 100) * fullH;

      const zoomArea = 400;
      const outputInternal = 300;

      canvas.width = outputInternal;
      canvas.height = outputInternal;

      ctx.drawImage(
        img,
        cropX - zoomArea / 2,
        cropY - zoomArea / 2,
        zoomArea,
        zoomArea,
        0,
        0,
        outputInternal,
        outputInternal
      );
    };
  }, [left, top]);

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
      {/* PIN BUTTON */}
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
            (s) => s.src === firstImage
          );
          setIndex(slideIndex >= 0 ? slideIndex : 0);
          setModalOpen(true);
        }}
      >
        <div style={{ position: "relative", width: 0, height: 0 }}>
          {/* LABEL ABOVE PIN */}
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
            className="top-[-18px] lg:top-0 h-7 md:h-10 lg:h-14"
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

      {/* MODAL CAROUSEL */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
            padding: "20px",
          }}
        >
          {/* CLOSE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setModalOpen(false);
            }}
            style={{
              position: "absolute",
              top: "20px",
              right: "13px",
              padding: "0px 6px",
              background: "white",
              color: "black",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            ✕
          </button>

          {/* IMAGE WRAPPER */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* PREV */}
            <button
              onClick={prev}
              style={{
                position: "absolute",
                left: "-50px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                fontSize: "40px",
                fontWeight: "bold",
                cursor: "pointer",
                background: "transparent",
                border: "none",
                zIndex: 100000,
              }}
            >
              ‹
            </button>

            {/* IMAGE */}
            <img
              src={globalSlides[index].src}
              style={{
                width: "56vw",
                maxHeight: "50vh",
                objectFit: "contain",
                borderRadius: "8px",
                display: "block",
              }}
            />

            {/* NEXT */}
            <button
              onClick={next}
              style={{
                position: "absolute",
                right: "-50px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                fontSize: "40px",
                fontWeight: "bold",
                cursor: "pointer",
                background: "transparent",
                border: "none",
              }}
            >
              ›
            </button>
          </div>

          {/* LABEL */}
          <div
            className="text-xs md:text-base"
            style={{
              marginTop: "15px",
              background: "white",
              padding: "6px 14px",
              color: "black",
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
