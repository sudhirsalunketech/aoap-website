"use client";

import { useEffect, useMemo, useRef, useState, memo } from "react";
import { useMobile } from "@/hooks/useMobile";
import { X } from "lucide-react";
import styles from "./Pin2D.module.scss";

let allSpotsOpen = false; // ✅ ONLY ADDITION

interface PinProps {
  left: string;
  top: string;
  label?: string;
  images: string[];
  allPins: { images: string[]; label?: string }[];
  labelPosition?: "above" | "below" | "left" | "right";
}

function Pin2DComponent({
  left,
  top,
  label,
  images,
  allPins,
  labelPosition = "below",
}: PinProps) {
  const [hover, setHover] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [showAllSpots, setShowAllSpots] = useState(false);
  const isMobile = useMobile();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const globalSlides = useMemo(
    () =>
      allPins.flatMap((p) =>
        p.images
          .filter((src) => Boolean(src?.trim()))
          .map((src) => ({
            src,
            label: p.label,
          }))
      ),
    [allPins]
  );

  const pinSlides = useMemo(
    () =>
      images
        .filter((src) => Boolean(src?.trim()))
        .map((src) => ({
          src,
          label,
        })),
    [images, label]
  );

  const currentSlides = showAllSpots ? globalSlides : pinSlides;
  const hasImages = pinSlides.length > 0;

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
        className={`${styles.pinRoot} ${!hasImages ? styles.pinRootDisabled : ""}`}
        style={{
          left,
          top,
          zIndex: hover ? 9999 : 1,
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => {
          if (!hasImages) return;
          allSpotsOpen = false; // ✅ reset when pin click
          setShowAllSpots(false); // Show only this pin's images
          setIndex(0); // Start from first image of this pin
          setModalOpen(true);
        }}
      >
        <div className={styles.pinInner}>
          {/* ZOOM CIRCLE */}
          <div
            className={`${styles.zoomCircle} ${
              hover ? styles.zoomCircleHover : ""
            } ${isMobile ? "w-16 h-16" : "w-10 h-10 sm:w-12 sm:h-12 3xl:w-16 3xl:h-16"}`}
          >
            <canvas ref={canvasRef} className={styles.zoomCanvas} />
          </div>

          {/* LINE - always visible, extends to label */}
          <div className={styles.pinLine} />

          {/* LABEL - show only on pin hover */}
          {label && hover && (
            <div
              className={`${styles.pinLabel} ${
                labelPosition === "above"
                  ? styles.pinLabelAbove
                  : styles.pinLabelBelow
              }`}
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
          className={styles.modalOverlay}
        >
          <div className={styles.modalFrame}>
            {currentSlides.length > 1 && (
              <button
                onClick={prev}
                className={`${styles.navButton} ${
                  isMobile ? styles.navButtonMobile : styles.navButtonDesktop
                } ${isMobile ? styles.navButtonPrevMobile : styles.navButtonPrev}`}
              >
                <svg
                  className={isMobile ? "w-3 h-3" : "w-5 h-5"}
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

            <div className={styles.imageFrame}>
              {/* ❌ CLOSE - positioned at top right corner of image */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  allSpotsOpen = false; // ✅ KEY FIX
                  setShowAllSpots(false);
                  setModalOpen(false);
                }}
                className={styles.closeButton}
              >
                <X className="w-4 h-4" />
              </button>

              <img
                src={currentSlides[index]?.src || images[0]}
                className={`${styles.modalImage} ${
                  isMobile ? styles.modalImageMobile : styles.modalImageDesktop
                }`}
              />
            </div>

            {currentSlides.length > 1 && (
              <button
                onClick={next}
                className={`${styles.navButton} ${
                  isMobile ? styles.navButtonMobile : styles.navButtonDesktop
                } ${isMobile ? styles.navButtonNextMobile : styles.navButtonNext}`}
              >
                <svg
                  className={isMobile ? "w-3 h-3" : "w-5 h-5"}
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

          <div className={`text-xs sm:text-sm ${styles.slideLabel}`}>
            {currentSlides[index]?.label || label}
          </div>
        </div>
      )}
    </>
  );
}

const Pin2D = memo(Pin2DComponent);
export default Pin2D;
