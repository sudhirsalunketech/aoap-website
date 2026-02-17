"use client";
import { ChevronRight, ChevronDown, ChevronLeft } from "lucide-react";
import Image from "next/image";
import React, { useState, useEffect, useRef, useCallback } from "react";
import styles from "./styles/GearheadExperience.module.scss";
import { useRouter } from "next/navigation";
import { useMobile } from "@/hooks/useMobile";
import CTAButtonV2 from "../common/CTAButtonV2";
import { COLORS } from "@/constants/colors";

type Feature = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  active?: boolean;
  imageUrl?: string;
  imageUrls?: string[];
};

const FEATURES: Feature[] = [
  {
    title: "Premium Custom Cabins",
    desc: "Relax in private cabins for 2 to 6 guests. These rustic-modern home bases keep you steps from the action.",
    active: true,
    imageUrl: "/images/stays/track-cabin-2.JPG",
    imageUrls: [
      "/images/stays/track-cabin-2.JPG",
      "/images/gearhead-section-images/cabin-gearhead.png",
      "/images/stays/details-image-3.jpg",
      "/images/stays/duplex-one-bedroom.png",
      "/images/stays/duplex-one-bedroom-1.jpg",
      "/images/stays/lake-cabin-image.png",
    ],
    icon: (
      <Image
        src="/images/svg/camping-tent-1.svg"
        alt="Cabins"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Chef-Curated Dining",
    desc: "Enjoy unlimited breakfast, to-go lunch, and gourmet 3-course dinners. Every meal is included from check-in to check-out.",
    imageUrl: "/images/adventure-food-images/continental-2.png",
    imageUrls: [
      "/images/adventure-food-images/continental-2.png",
      "/images/adventure-food-images/sit-down-dinner-1.jpg",
      "/images/adventure-food-images/sit-down-dinner-2.jpg",
      "/images/adventure-food-images/to-go-dinner-1.png",
      "/images/adventure-food-images/to-go-dinner-2.png",
      "/images/adventure-food-images/to-go-lunch-3.png",
    ],
    icon: (
      <Image
        src="/images/gearhead-section-images/food-icon.png"
        alt="Dining"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Pro-Level Racing Clinics",
    desc: "Master our professional tracks with a Polaris RZR SxS. Your stay includes daily, expert-led 4-hour high-octane sessions.",
    imageUrl: "/images/gearhead-section-images/water-atv-gearhead.png",
    imageUrls: [
      "/images/gearhead-section-images/water-atv-gearhead.png",
      "/images/gearhead-section-images/racing-clinic-3.jpg",
      "/images/gearhead-section-images/racing-clinic-1.png",
      "/images/gearhead-section-images/racing-clinic-2.jpg",
      "/images/gearhead-section-images/racing-clinic-4.jpg",
    ],
    icon: (
      <Image
        src="/images/gearhead-section-images/mountain-bike.png"
        alt="Racing"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Off-Road Expeditions",
    desc: "Experience guided trail and adrenaline-packed night rides through scenic creeks. We provide all gear and guides for your adventure.",
    imageUrl: "/images/gearhead-section-images/trails-7.JPG",
    imageUrls: [
      "/images/gearhead-section-images/trails-7.JPG",
      "/images/gearhead-section-images/trails-2.JPG",
      "/images/gearhead-section-images/trails-3.jpg",
      "/images/gearhead-section-images/trails-4.jpg",
      "/images/gearhead-section-images/trails-5.jpg",
      "/images/gearhead-section-images/trails-6.jpg",
      "/images/gearhead-section-images/trails-1.JPG",
    ],
    icon: (
      <Image
        src="/images/svg/beach-cabana-1.svg"
        alt="Off-Road"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "The Adventure Hub",
    desc: "Fuel your competitive side with high-speed Go-Karts, a custom RC track, and an Arcade. Test your skill with Archery and Axe Throwing.",
    imageUrl: "/images/map/go-karts.jpg",
    imageUrls: [
      "/images/map/go-karts.jpg",
      "/images/gearhead-section-images/accordion-4.png",
    ],
    icon: (
      <Image
        src="/images/gearhead-section-images/amenities-track.png"
        alt="Adventure Hub"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Pool & Lazy River",
    desc: "Recharge at our seasonal pool complex featuring a scenic lazy river. It is the perfect spot to cool off between adventures.",
    imageUrl: "/images/map/pool-1.jpg",
    imageUrls: [
      "/images/map/pool-1.jpg",
      "/images/map/pool-1.jpg",
      "/images/map/pool-2.JPG",
      "/images/map/pool-3.jpg",
      "/images/map/pool-4.JPG",
      "/images/map/pool-5.jpg",
      "/images/map/pool-6.JPG",
      "/images/map/pool-7.jpg",
      "/images/map/pool-8.JPG",
    ],
    icon: (
      <Image
        src="/images/gearhead-section-images/pool-complex.png"
        alt="Pool"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Family-Focused Amenities",
    desc: "Enjoy toddler SxS tracks, baby Highland cow encounters, and our splash pad. Relax with nightly bonfires and s'mores by the fire.",
    imageUrl: "/images/gearhead-section-images/toddle-1.jpg",
    imageUrls: [
      "/images/gearhead-section-images/toddle-1.jpg",
      "/images/gearhead-section-images/toddle-2.jpg",
      "/images/gearhead-section-images/toddle-3.jpg",
      "/images/gearhead-section-images/toddle-4.jpg",
      "/images/gearhead-section-images/toddle-5.jpg",
      "/images/gearhead-section-images/toddle-6.jpg",
      "/images/gearhead-section-images/toddle-7.jpg",
    ],
    icon: (
      <Image
        src="/images/svg/camping-tent-1.svg"
        alt="Family"
        width={24}
        height={24}
      />
    ),
  },
  {
    title: "Full-Service Concierge",
    desc: "Our dedicated team handles everything from itinerary reservations to seamless check-in and checkout. We make your stay effortless.",
    imageUrl: "/images/call-to-action.png",
    imageUrls: ["/images/call-to-action.png"],
    icon: (
      <Image
        src="/images/svg/employee-1.svg"
        alt="Concierge"
        width={24}
        height={24}
      />
    ),
  },
];

const HERO_BG_URL = "/images/gearhead-bg.jpeg";
const DEFAULT_FEATURE_IMAGE_URL =
  "/images/gearhead-section-images/accordion-1.png";

export default function GearheadExperience() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const [isImageExpanded, setIsImageExpanded] = useState<boolean>(true);
  const [currentImageIndex, setCurrentImageIndex] = useState<{
    [key: number]: number;
  }>({});
  const [isPaused, setIsPaused] = useState<{ [key: number]: boolean }>({});
  const autoSlideIntervalRefs = useRef<{
    [key: number]: NodeJS.Timeout | null;
  }>({});
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const [isDragging, setIsDragging] = useState(false);
  const router = useRouter();
  const isMobile = useMobile();

  const getCurrentImage = (featureIndex: number) => {
    const feature = FEATURES[featureIndex];
    if (!feature) return DEFAULT_FEATURE_IMAGE_URL;

    const images =
      feature.imageUrls ||
      (feature.imageUrl ? [feature.imageUrl] : [DEFAULT_FEATURE_IMAGE_URL]);
    const currentIndex = currentImageIndex[featureIndex] || 0;
    return images[currentIndex] || images[0] || DEFAULT_FEATURE_IMAGE_URL;
  };

  const getImageCount = (featureIndex: number) => {
    const feature = FEATURES[featureIndex];
    if (!feature) return 1;
    return feature.imageUrls?.length || (feature.imageUrl ? 1 : 1);
  };

  const goToNextImage = (featureIndex: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const count = getImageCount(featureIndex);
    setCurrentImageIndex((prev) => ({
      ...prev,
      [featureIndex]: ((prev[featureIndex] || 0) + 1) % count,
    }));
  };

  const goToPrevImage = (featureIndex: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const count = getImageCount(featureIndex);
    setCurrentImageIndex((prev) => ({
      ...prev,
      [featureIndex]: ((prev[featureIndex] || 0) - 1 + count) % count,
    }));
  };

  const goToImage = (
    featureIndex: number,
    imageIndex: number,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => ({
      ...prev,
      [featureIndex]: imageIndex,
    }));
  };

  // Swipe handlers for touch devices
  const minSwipeDistance = 30;

  const onTouchStart = (e: React.TouchEvent, featureIndex: number) => {
    const imageCount = getImageCount(featureIndex);
    if (imageCount <= 1) return; // Don't allow swipe if only one image

    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
    setIsPaused((prev) => ({
      ...prev,
      [featureIndex]: true,
    }));
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!touchStart) return;
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
    // Prevent scrolling if horizontal swipe
    const distanceX = Math.abs(touchStart.x - e.targetTouches[0].clientX);
    const distanceY = Math.abs(touchStart.y - e.targetTouches[0].clientY);
    if (distanceX > distanceY) {
      e.preventDefault();
    }
  };

  const onTouchEnd = (
    featureIndex: number,
    e?: React.TouchEvent<HTMLDivElement>
  ) => {
    if (!touchStart) {
      setIsPaused((prev) => ({
        ...prev,
        [featureIndex]: false,
      }));
      return;
    }

    const imageCount = getImageCount(featureIndex);
    if (imageCount <= 1) {
      setTouchStart(null);
      setTouchEnd(null);
      setIsPaused((prev) => ({
        ...prev,
        [featureIndex]: false,
      }));
      return;
    }

    // If no touchEnd, it was just a tap (not a swipe)
    if (!touchEnd) {
      setTouchStart(null);
      setTouchEnd(null);
      setIsPaused((prev) => ({
        ...prev,
        [featureIndex]: false,
      }));
      // Tap will be handled by onTouchEnd click handler
      return;
    }

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isLeftSwipe = distanceX > minSwipeDistance;
    const isRightSwipe = distanceX < -minSwipeDistance;
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

    // Only trigger if horizontal swipe is more significant than vertical
    if (!isVerticalSwipe) {
      if (isLeftSwipe) {
        goToNextImage(featureIndex);
      } else if (isRightSwipe) {
        goToPrevImage(featureIndex);
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
    setIsPaused((prev) => ({
      ...prev,
      [featureIndex]: false,
    }));
  };

  // Mouse drag handlers for desktop
  const [mouseStart, setMouseStart] = useState<{ x: number; y: number } | null>(
    null
  );
  const [mouseEnd, setMouseEnd] = useState<{ x: number; y: number } | null>(
    null
  );
  const draggingFeatureRef = useRef<number | null>(null);
  const mouseStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasDraggedRef = useRef<boolean>(false);

  const clickPositionRef = useRef<{
    x: number;
    element: HTMLElement | null;
  } | null>(null);

  const onMouseDown = (e: React.MouseEvent) => {
    if (selectedIndex === null) return;
    const imageCount = getImageCount(selectedIndex);
    if (imageCount <= 1) return; // Don't allow drag if only one image

    e.preventDefault();
    setIsDragging(true);
    hasDraggedRef.current = false;
    draggingFeatureRef.current = selectedIndex;
    const startPos = { x: e.clientX, y: e.clientY };
    mouseStartRef.current = startPos;
    clickPositionRef.current = {
      x: e.clientX,
      element: e.currentTarget as HTMLElement,
    };
    setMouseEnd(null);
    setMouseStart(startPos);
    setIsPaused((prev) => ({ ...prev, [selectedIndex]: true }));
  };

  const handleImageTouchClick = (
    e: React.TouchEvent<HTMLDivElement>,
    featureIndex: number
  ) => {
    // Only handle if it was a tap (no significant movement)
    if (!touchStart) return;

    const touch = e.changedTouches[0];
    const distanceX = Math.abs(touchStart.x - touch.clientX);
    const distanceY = Math.abs(touchStart.y - touch.clientY);

    // If moved more than 10px, it was a swipe, not a tap
    if (distanceX > 10 || distanceY > 10) return;

    const imageCount = getImageCount(featureIndex);
    if (imageCount <= 1) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = touch.clientX - rect.left;
    const imageWidth = rect.width;
    const isLeftClick = clickX < imageWidth / 2;

    if (isLeftClick) {
      goToPrevImage(featureIndex);
    } else {
      goToNextImage(featureIndex);
    }
  };

  // Add document-level mouse event listeners for drag
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseStartRef.current) return;
      const distanceX = Math.abs(mouseStartRef.current.x - e.clientX);
      const distanceY = Math.abs(mouseStartRef.current.y - e.clientY);
      // Mark as dragged if moved more than 5px
      if (distanceX > 5 || distanceY > 5) {
        hasDraggedRef.current = true;
      }
      setMouseEnd({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!mouseStartRef.current || draggingFeatureRef.current === null) {
        setIsDragging(false);
        draggingFeatureRef.current = null;
        mouseStartRef.current = null;
        if (selectedIndex !== null) {
          setIsPaused((prev) => ({
            ...prev,
            [selectedIndex]: false,
          }));
        }
        return;
      }

      const featureIndex = draggingFeatureRef.current;
      const imageCount = getImageCount(featureIndex);

      if (imageCount <= 1) {
        setMouseStart(null);
        setMouseEnd(null);
        setIsDragging(false);
        draggingFeatureRef.current = null;
        mouseStartRef.current = null;
        setIsPaused((prev) => ({
          ...prev,
          [featureIndex]: false,
        }));
        return;
      }

      const endX = e.clientX;
      const endY = e.clientY;
      const distanceX = mouseStartRef.current.x - endX;
      const distanceY = mouseStartRef.current.y - endY;
      const isLeftSwipe = distanceX > minSwipeDistance;
      const isRightSwipe = distanceX < -minSwipeDistance;
      const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX);

      // Only trigger if horizontal swipe is more significant than vertical
      if (!isVerticalSwipe) {
        if (isLeftSwipe) {
          goToNextImage(featureIndex);
        } else if (isRightSwipe) {
          goToPrevImage(featureIndex);
        }
      }

      const wasDrag = hasDraggedRef.current;
      const clickPos = clickPositionRef.current;

      setMouseStart(null);
      setMouseEnd(null);
      setIsDragging(false);
      draggingFeatureRef.current = null;
      mouseStartRef.current = null;
      hasDraggedRef.current = false;
      setIsPaused((prev) => ({
        ...prev,
        [featureIndex]: false,
      }));

      // If it was just a click (not a drag), handle navigation
      if (!wasDrag && clickPos && clickPos.element) {
        const rect = clickPos.element.getBoundingClientRect();
        const clickX = clickPos.x - rect.left;
        const imageWidth = rect.width;
        const isLeftClick = clickX < imageWidth / 2;

        if (isLeftClick) {
          goToPrevImage(featureIndex);
        } else {
          goToNextImage(featureIndex);
        }
      }

      clickPositionRef.current = null;
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, selectedIndex]);

  // Auto-slide functionality for all tabs
  useEffect(() => {
    // Clear all existing intervals
    Object.values(autoSlideIntervalRefs.current).forEach((interval) => {
      if (interval) clearInterval(interval);
    });
    autoSlideIntervalRefs.current = {};

    // Set up auto-slide for each feature that has multiple images
    FEATURES.forEach((feature, index) => {
      const imageCount = getImageCount(index);
      if (imageCount <= 1) return;

      // On mobile, only auto-slide if this tab is selected and image is expanded
      if (isMobile) {
        if (selectedIndex !== index || !isImageExpanded) return;
      }

      // Only auto-slide if not paused for this specific tab
      if (!isPaused[index]) {
        autoSlideIntervalRefs.current[index] = setInterval(() => {
          setCurrentImageIndex((prev) => ({
            ...prev,
            [index]: ((prev[index] || 0) + 1) % imageCount,
          }));
        }, 3000); // Change image every 3 seconds
      }
    });

    return () => {
      // Clean up all intervals on unmount
      Object.values(autoSlideIntervalRefs.current).forEach((interval) => {
        if (interval) clearInterval(interval);
      });
      autoSlideIntervalRefs.current = {};
    };
  }, [isPaused, isMobile, isImageExpanded, selectedIndex]);

  return (
    <div
      className={`${isMobile ? "" : "pl-90"} relative text-white min-h-[600px] lg:min-h-[420px] w-full max-w-full overflow-hidden`}
      style={
        {
          "--gearhead-hover-mint": COLORS.hoverMint,
          "--gearhead-accent-green": COLORS.accentGreen,
          "--gearhead-brand-orange": COLORS.brandOrange,
          marginTop: "-3px",
          marginBottom: "-3px",
          borderTop: "none",
          borderBottom: "none",
        } as React.CSSProperties
      }
    >
      {/* background via CSS class to avoid inline styles - extended to ensure perfect edge */}
      <div
        className="absolute z-0 hero-bg"
        style={{ top: "-4px", bottom: "-4px", left: 0, right: 0 }}
        aria-hidden
      />

      {/* TOPO OVERLAY — FIGMA STYLE - extended to ensure perfect edge */}
      <div
        className="absolute z-[1] bg-[url('/images/lines.png')] bg-repeat bg-[length:20px_auto] opacity-100 pointer-events-none"
        style={{ top: "-4px", bottom: "-4px", left: 0, right: 0 }}
      />

      {/* Solid color strip at top edge to ensure perfect edge - extended */}
      <div
        className="absolute z-[2] top-[-4px] left-0 right-0 h-[5px]"
        style={{ backgroundColor: "#2d4937" }}
        aria-hidden
      />
      <div
        className="absolute z-[2] bottom-[-4px] left-0 right-0 h-[5px]"
        style={{ backgroundColor: "#2d4937" }}
        aria-hidden
      />

      <div className="relative z-10 max-w-[1400px] pb-8 mx-auto px-4 lg:px-8 overflow-x-visible w-full pt-0 pb-0">
        <div className="text-center mb-4 pt-8 flex flex-col items-center">
          <h1 className="text-2xl lg:text-4xl 2xl:text-5xl font-bold text-white mb-3">
            The Ultimate All-Inclusive Adventure
          </h1>
          <p className="text-[11px] 2xl:text-base text-white max-w-[520px] mt-3 mx-auto text-center md:translate-x-[15px] leading-relaxed">
            Your stay starts at your private cabin doorstep with unlimited
            breakfast, lunch, and signature 3-course dinners. Spend your energy
            on daily racing clinics, guided trail rides, and curated classes, or
            unwind with resort amenities like the pool, go-karts, and campfires.
          </p>
          <div className="md:hidden flex justify-center mt-6">
            <CTAButtonV2
              text="Book Your Experience"
              variant="white"
              iconSrc="/images/svg/car.svg"
              showAnimation={true}
              className="!text-xs !min-h-[10px] !pl-4 !bg-white !text-[var(--brand-black)] hover:!bg-[var(--brand-black)] hover:!text-white !border !border-[var(--brand-orange)]"
              onClick={() => {
                router.push("/en/all-inclusive-experience");
              }}
            />
          </div>
        </div>

        {/* LEFT SHIFT PRESERVED */}
        <div className="flex flex-col lg:flex-row items-center relative overflow-visible gap-6 lg:gap-0">
          {/* Left column with higher z-index to overlap */}
          <div className="w-full lg:w-auto lg:shrink-0 flex relative z-30 lg:px-6 lg:translate-x-16">
            <div className="w-full max-w-full lg:max-w-[380px] flex flex-col items-center">
              {/* Feature Section Heading - centered over the card */}
              <h2 className="text-white text-xl font-semibold mb-8 text-center w-full">
                What&apos;s Included:
              </h2>

              {/* Card + items - fixed width so everything lines up */}
              <div
                className={`backdrop-blur-sm rounded-3xl mt-2 shadow-2xl overflow-hidden text-gray-800 p-2 relative z-40 w-full lg:mr-0 min-w-0 ${styles.cardWithTexture}`}
              >
                <div className={`space-y-0.5 ${styles.cardContent}`}>
                  {FEATURES.map((f, i) => {
                    const isSelected = i === selectedIndex;
                    return (
                      <React.Fragment key={f.title}>
                        {isMobile ? (
                          <div
                            className={`rounded-xl overflow-hidden transition-all duration-500 ease-in-out ${
                              isSelected && isImageExpanded
                                ? ""
                                : isSelected
                                  ? ""
                                  : "bg-white"
                            }`}
                            style={
                              isSelected && isImageExpanded
                                ? { backgroundColor: COLORS.accentGreen }
                                : {}
                            }
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (isSelected && isImageExpanded) {
                                  // If clicking the same selected item and image is open, close it
                                  setIsImageExpanded(false);
                                  setSelectedIndex(null);
                                } else {
                                  // Select new item and open image
                                  setSelectedIndex(i);
                                  setIsImageExpanded(true);
                                }
                              }}
                              className={`group w-full flex items-start gap-2 py-1 px-2 transition-all focus:outline-none ${
                                isSelected && isImageExpanded
                                  ? "text-white"
                                  : isSelected
                                    ? "text-white"
                                    : "text-gray-700"
                              }`}
                              style={
                                isSelected && isImageExpanded
                                  ? {}
                                  : isSelected
                                    ? { backgroundColor: COLORS.accentGreen }
                                    : {}
                              }
                            >
                              <div
                                className={`shrink-0 flex items-center ${
                                  isSelected && isImageExpanded
                                    ? "brightness-0 invert"
                                    : isSelected
                                      ? "brightness-0 invert"
                                      : "text-gray-500"
                                }`}
                              >
                                {f.icon}
                              </div>
                              <div className="flex-1 text-left min-w-0">
                                <span
                                  className={`font-semibold text-sm leading-[9px] ${
                                    isSelected && isImageExpanded
                                      ? "text-white"
                                      : isSelected
                                        ? "text-white"
                                        : "text-[var(--brand-black)]"
                                  }`}
                                >
                                  {f.title}:
                                </span>
                                <span
                                  className={`text-[11px] ml-1 leading-[14px] ${
                                    isSelected && isImageExpanded
                                      ? "text-white"
                                      : isSelected
                                        ? "text-white"
                                        : "text-gray-600"
                                  }`}
                                >
                                  {f.desc}
                                </span>
                              </div>
                              <ChevronDown
                                size={16}
                                className={`shrink-0 self-center transition-transform duration-300 ${
                                  isSelected && isImageExpanded
                                    ? "text-white rotate-180"
                                    : isSelected
                                      ? "text-white"
                                      : "text-gray-400"
                                }`}
                              />
                            </button>

                            {/* Mobile Image Section - Appears directly below selected item with shared background */}
                            {isSelected && (
                              <div
                                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                                  isImageExpanded
                                    ? "max-h-[1000px] opacity-100"
                                    : "max-h-0 opacity-0"
                                }`}
                              >
                                <div className="px-2 pb-2">
                                  <div
                                    className="relative rounded-lg overflow-hidden min-h-[300px] w-full group cursor-grab active:cursor-grabbing"
                                    style={{ touchAction: "pan-y" }}
                                    onTouchStart={(e) => onTouchStart(e, i)}
                                    onTouchMove={onTouchMove}
                                    onTouchEnd={(e) => {
                                      onTouchEnd(i, e);
                                      handleImageTouchClick(e, i);
                                    }}
                                  >
                                    <Image
                                      src={
                                        f.imageUrls && f.imageUrls.length > 0
                                          ? f.imageUrls[
                                              currentImageIndex[i] || 0
                                            ] || f.imageUrls[0]
                                          : f.imageUrl ||
                                            DEFAULT_FEATURE_IMAGE_URL
                                      }
                                      alt={f.title || "Feature image"}
                                      fill
                                      sizes="100vw"
                                      className="object-cover object-center transition-opacity duration-300"
                                      unoptimized
                                    />

                                    {/* Mobile Slider Navigation */}
                                    {f.imageUrls && f.imageUrls.length > 1 && (
                                      <>
                                        {/* Side arrows (unchanged) */}
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            goToPrevImage(i, e);
                                          }}
                                          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                          aria-label="Previous image"
                                        >
                                          <ChevronLeft size={20} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            goToNextImage(i, e);
                                          }}
                                          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                          aria-label="Next image"
                                        >
                                          <ChevronRight size={20} />
                                        </button>

                                        {/* Bottom navigation: small Prev/Next buttons instead of dots */}
                                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              goToPrevImage(i, e);
                                            }}
                                            className="p-1.5 rounded-full bg-white text-[var(--brand-black)] hover:bg-[var(--gearhead-brand-orange)] hover:text-white shadow-md transition-colors flex items-center justify-center"
                                            aria-label="Previous image"
                                          >
                                            <ChevronLeft size={14} />
                                          </button>
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              goToNextImage(i, e);
                                            }}
                                            className="p-1.5 rounded-full bg-white text-[var(--brand-black)] hover:bg-[var(--gearhead-brand-orange)] hover:text-white shadow-md transition-colors flex items-center justify-center"
                                            aria-label="Next image"
                                          >
                                            <ChevronRight size={14} />
                                          </button>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedIndex(i);
                              // Reset image index when switching features
                              setCurrentImageIndex((prev) => ({
                                ...prev,
                                [i]: 0,
                              }));
                            }}
                            className={`group w-full flex items-start gap-2 py-2 px-2 rounded-xl transition-all focus:outline-none ${
                              isSelected
                                ? "bg-[#2D4937] text-white"
                                : "hover:bg-[var(--gearhead-hover-mint)] hover:text-[var(--gearhead-accent-green)]"
                            }`}
                          >
                            <div
                              className={`shrink-0 flex items-center ${
                                isSelected
                                  ? "brightness-0 invert"
                                  : "text-gray-500 group-hover:brightness-100 group-hover:invert-0"
                              }`}
                            >
                              {f.icon}
                            </div>
                            <div
                              className="flex-1 text-left min-w-0"
                              style={{ lineHeight: "1.1" }}
                            >
                              <span
                                className={`font-semibold text-[11px] ${isSelected ? "text-white" : "text-gray-700 group-hover:text-[var(--gearhead-accent-green)]"} leading-none`}
                              >
                                {f.title}:{" "}
                              </span>
                              <span
                                className={`text-xs leading-none ${isSelected ? "text-white" : "text-gray-600 group-hover:text-[var(--gearhead-accent-green)]"}`}
                              >
                                {f.desc}
                              </span>
                            </div>
                            <ChevronRight
                              size={16}
                              className={`shrink-0 self-center ${isSelected ? "text-white" : "text-gray-400 group-hover:text-[var(--gearhead-accent-green)]"}`}
                            />
                          </button>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* View Details sign */}
              <div className="mt-4 w-full flex lg:block">
                <button
                  type="button"
                  className="relative group cursor-pointer mx-auto lg:mx-2"
                  aria-label="View Details"
                  onClick={() => router.push("/en/all-inclusive-experience")}
                >
                  {/* Wooden Post */}
                  <div className="absolute -bottom-9 left-8 lg:left-4 z-0 w-full lg:w-[600px] h-[60px]">
                    <Image
                      src="/images/svg/viewdetails-image/Group-1.svg"
                      alt="Wooden post"
                      width={250}
                      height={30}
                      className="h-full w-auto"
                      unoptimized
                    />
                  </div>

                  {/* Wooden Sign Container */}
                  <div className="relative z-10 group-hover:rotate-[-3deg] group-hover:scale-105 transition-transform duration-300 w-[155px] h-[45px]">
                    <Image
                      src="/images/svg/viewdetails-image/Group.svg"
                      unoptimized
                      alt="Wooden sign"
                      width={175}
                      height={45}
                      className="w-full h-full object-contain"
                    />

                    <div className="absolute inset-0 flex items-center justify-between pl-5 pr-6">
                      <span className="text-white text-[13px] font-semibold whitespace-nowrap">
                        View Details
                      </span>

                      <div className="relative flex items-center justify-center w-[22px] h-[22px] -translate-x-[1px]">
                        <Image
                          src="/images/svg/viewdetails-image/Ellipse-6310.svg"
                          alt="Orange circle"
                          width={22}
                          height={22}
                          className="w-full h-full"
                          unoptimized
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Image
                            src="/images/svg/viewdetails-image/57b4f55f812ddc9a42e80d87e6c21bf06a050179.gif"
                            alt="Arrow animation"
                            width={14}
                            height={14}
                            unoptimized
                            className="w-3.5 h-3.5"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right column: framed feature image (UNCHANGED) */}
          <div className="hidden lg:block w-full lg:w-[59%] lg:shrink-0 relative z-10 lg:-ml-[15px] lg:pr-6">
            <div
              className={`relative rounded-[24px] overflow-hidden shadow-2xl pl-0 pr-6 pb-6 pt-6 ${styles.featureBgTexture}`}
            >
              <div
                className="relative rounded-xl overflow-hidden min-h-[600px] w-full z-10 group cursor-grab active:cursor-grabbing select-none"
                style={{ touchAction: "pan-y" }}
                onMouseEnter={() => {
                  if (selectedIndex !== null && !isDragging) {
                    setIsPaused((prev) => ({ ...prev, [selectedIndex]: true }));
                  }
                }}
                onMouseLeave={() => {
                  if (selectedIndex !== null && !isDragging) {
                    setIsPaused((prev) => ({
                      ...prev,
                      [selectedIndex]: false,
                    }));
                  }
                }}
                onMouseDown={onMouseDown}
              >
                <Image
                  src={
                    selectedIndex !== null
                      ? getCurrentImage(selectedIndex)
                      : DEFAULT_FEATURE_IMAGE_URL
                  }
                  alt={
                    selectedIndex !== null && FEATURES[selectedIndex]
                      ? FEATURES[selectedIndex].title || "Feature image"
                      : "Feature image"
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 62vw, 868px"
                  className="object-cover object-center transition-opacity duration-300"
                  unoptimized
                />

                {/* Slider Navigation - Only show if multiple images */}
                {selectedIndex !== null && getImageCount(selectedIndex) > 1 && (
                  <>
                    {/* Side arrows (unchanged) */}
                    <button
                      onClick={(e) => goToPrevImage(selectedIndex, e)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      onClick={(e) => goToNextImage(selectedIndex, e)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label="Next image"
                    >
                      <ChevronRight size={24} />
                    </button>

                    {/* Bottom navigation: small Prev/Next buttons instead of dots */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-3">
                      <button
                        onClick={(e) => goToPrevImage(selectedIndex, e)}
                        className="p-2 rounded-full bg-black/60 text-white hover:bg-[var(--gearhead-brand-orange)] transition-colors flex items-center justify-center"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={(e) => goToNextImage(selectedIndex, e)}
                        className="p-2 rounded-full bg-black/60 text-white hover:bg-[var(--gearhead-brand-orange)] transition-colors flex items-center justify-center"
                        aria-label="Next image"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              className="absolute top-[50%] -translate-y-1/2 hidden lg:flex lg:right-0 xl:-right-6 z-20 w-[120px] h-[120px] flex-col items-center justify-center cursor-pointer group overflow-visible"
              aria-label="Book Your Ultimate Experience"
              onClick={() => {
                router.push("/en/all-inclusive-experience");
              }}
            >
              {/* Glow SVG */}
              <div className="absolute pointer-events-none z-0 w-[160px] h-[160px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <Image
                  src="/images/gearhead-section-images/glow.svg"
                  alt="Glow effect"
                  width={180}
                  height={180}
                  className="opacity-100 group-hover:opacity-0 transition-opacity duration-300"
                  unoptimized
                />
              </div>

              {/* Orange circle background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="pointer-events-none transition-all duration-300 w-[120px] h-[120px] rounded-full bg-brand-orange" />

                {/* Color overlay on hover */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[rgba(45,73,55,1)]" />
              </div>

              {/* Circular text inside the circle */}
              <div className="absolute inset-0 w-[120px] h-[120px] pointer-events-none flex items-center justify-center">
                <svg
                  className="circular-text-svg"
                  width="120"
                  height="120"
                  viewBox="0 0 120 120"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <defs>
                    <path
                      id="circular-path-book"
                      d="M 60, 10 A 50, 50 0 1, 1 60, 110 A 50, 50 0 1, 1 60, 10"
                      fill="none"
                    />
                  </defs>
                  <text
                    fill="white"
                    fontSize="7"
                    fontWeight="700"
                    letterSpacing="1px"
                    fontFamily="Poppins, sans-serif"
                  >
                    <textPath href="#circular-path-book" startOffset="0%">
                      BOOK YOUR ULTIMATE EXPERIENCE • BOOK YOUR ULTIMATE
                      EXPERIENCE • BOOK YOUR ULTIMATE EXPERIENCE •
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* White circle with arrow - centered */}
              <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <div className="relative w-[28px] h-[28px] flex items-center justify-center">
                  <Image
                    src="/images/svg/book-your-section-image/Ellipse-6304.svg"
                    alt="White circle outline"
                    width={28}
                    height={28}
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    unoptimized
                  />
                  <Image
                    src="/images/svg/book-your-section-image/arrow_forward.svg"
                    alt="Arrow forward"
                    width={11}
                    height={10}
                    className="relative z-10 arrow-slide-animation"
                    unoptimized
                  />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Local CSS to replace inline styles (keeps design identical) */}
      <style jsx>{`
        .hero-bg {
          background-image:
            linear-gradient(
              180deg,
              var(--Accent-Green, #2d4937) 0%,
              rgba(51, 66, 56, 0.4) 41.99%,
              var(--Accent-Green, #2d4937) 100%
            ),
            url(${HERO_BG_URL});
          background-size: cover;
          background-position: center;
        }
      `}</style>
      <style jsx global>{`
        @keyframes arrow-slide {
          0% {
            transform: translateX(0);
            opacity: 1;
          }
          50% {
            transform: translateX(30px);
            opacity: 0;
          }
          51% {
            transform: translateX(-30px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .group:hover .arrow-slide-animation {
          animation: arrow-slide 0.6s ease-in-out forwards;
        }

        @keyframes rotate-circular-text {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        .circular-text-svg {
          position: absolute;
          left: 50%;
          top: 50%;
          animation: rotate-circular-text 15s linear infinite;
          transform-origin: 60px 60px;
        }

        .mobile-cta-orange-icon button span[class*="iconWrapper"] {
          background-color: #f5a039 !important;
          border: none !important;
        }

        .mobile-cta-orange-icon button:hover span[class*="iconWrapper"] {
          background-color: #f5a039 !important;
          border: none !important;
        }
      `}</style>
    </div>
  );
}
