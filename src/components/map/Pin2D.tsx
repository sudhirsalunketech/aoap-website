"use client";

import { useEffect, useMemo, useRef, useState, memo } from "react";
import { useMobile } from "@/hooks/useMobile";

let allSpotsOpen = false; // ✅ ONLY ADDITION

interface PinProps {
  left: string;
  top: string;
  label?: string;
  images: string[];
  allPins: { images: string[]; label?: string }[];
}

function Pin2DComponent({ left, top, label, images, allPins }: PinProps) {
  const [hover, setHover] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [showAllSpots, setShowAllSpots] = useState(false);
  const isMobile = useMobile();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const globalSlides = useMemo(
    () =>
      allPins.flatMap((p) =>
        p.images.map((src) => ({
          src,
          label: p.label,
        }))
      ),
    [allPins]
  );

  const pinSlides = useMemo(
    () =>
      images.map((src) => ({
        src,
        label,
      })),
    [images, label]
  );

  const currentSlides = showAllSpots ? globalSlides : pinSlides;

  const previewSrc = images[0] || "/images/map/panoroma-img.jpg";

  // 🔹 OPEN FROM "ALL SPOTS"
  useEffect(() => {
    const openAllHandler = () => {
      if (allSpotsOpen) return; // ✅ IMPORTANT FIX

      allSpotsOpen = true;
      setShowAllSpots(true);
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
    img.src = previewSrc;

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
  }, [previewSrc]);

  const next = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIndex((i) => (i + 1) % currentSlides.length);
  };

  const prev = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIndex((i) => (i - 1 + currentSlides.length) % currentSlides.length);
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
          allSpotsOpen = false; // ✅ reset when pin click
          setShowAllSpots(false); // Show only this pin's images
          setIndex(0); // Start from first image of this pin
          setModalOpen(true);
        }}
      >
        <div style={{ position: "relative", width: 0, height: 0 }}>
          {/* ZOOM CIRCLE */}
          <div
            className={
              isMobile
                ? "w-16 h-16"
                : "w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16"
            }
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

          {/* LINE - always visible, extends to label */}
          <div
            style={{
              position: "absolute",
              top: "-23px",
              left: "50%",
              transform: "translateX(-50%)",
              width: 2,
              height: "40px",
              background: "white",
              zIndex: 5,
            }}
          />

          {/* LABEL - always visible */}
          {label && (
            <div
              style={{
                position: "absolute",
                top: "10px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "black",
                color: "white",
                padding: "0px 4px",
                fontSize: "9px",
                borderRadius: "8px",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
                zIndex: 999,
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              }}
            >
              {label}
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div
          onClick={() => {
            setShowAllSpots(false);
            setModalOpen(false);
          }}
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
          <div style={{ position: "relative", display: "inline-block" }}>
            {currentSlides.length > 1 && (
              <button
                onClick={prev}
                style={{
                  position: "absolute",
                  left: isMobile ? "-32px" : "-10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: isMobile ? "28px" : "44px",
                  height: isMobile ? "28px" : "44px",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.9)",
                  border: isMobile ? "1px solid white" : "2px solid white",
                  color: "black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 5,
                  transition: "all 0.3s ease",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 1)";
                  e.currentTarget.style.transform =
                    "translateY(-50%) scale(1.1)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
                  e.currentTarget.style.transform = "translateY(-50%) scale(1)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
                }}
              >
                <svg
                  width={isMobile ? "12" : "20"}
                  height={isMobile ? "12" : "20"}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}

            <div style={{ position: "relative", display: "inline-block" }}>
              {/* ❌ CLOSE - positioned at top right corner of image */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  allSpotsOpen = false; // ✅ KEY FIX
                  setShowAllSpots(false);
                  setModalOpen(false);
                }}
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  background: "rgba(0,0,0,0.7)",
                  color: "white",
                  borderRadius: "50%",
                  width: "28px",
                  height: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  fontSize: "16px",
                  border: "2px solid white",
                  cursor: "pointer",
                  zIndex: 20,
                  transition: "background 0.2s ease, transform 0.2s ease",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.9)";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.7)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ✕
              </button>

              <img
                src={currentSlides[index]?.src || images[0]}
                className="!max-h-[200px] sm:!max-h-[50vh]"
                style={{
                  width: isMobile ? "250px" : "56vw",
                  height: isMobile ? "200px" : "auto",
                  maxHeight: "50vh",
                  objectFit: isMobile ? "cover" : "contain",
                  borderRadius: "8px",
                  display: "block",
                }}
              />
            </div>

            {currentSlides.length > 1 && (
              <button
                onClick={next}
                style={{
                  position: "absolute",
                  right: isMobile ? "-32px" : "-10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: isMobile ? "28px" : "44px",
                  height: isMobile ? "28px" : "44px",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.9)",
                  border: isMobile ? "1px solid white" : "2px solid white",
                  color: "black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 5,
                  transition: "all 0.3s ease",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 1)";
                  e.currentTarget.style.transform =
                    "translateY(-50%) scale(1.1)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
                  e.currentTarget.style.transform = "translateY(-50%) scale(1)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
                }}
              >
                <svg
                  width={isMobile ? "12" : "20"}
                  height={isMobile ? "12" : "20"}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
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
            {currentSlides[index]?.label || label}
          </div>
        </div>
      )}
    </>
  );
}

const Pin2D = memo(Pin2DComponent);
export default Pin2D;
