"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import CTAButton from "@/components/common/CTAButton";
import { useEffect, useRef, useState } from "react";
import styles from "./styles/EventsSection.module.scss";
import { eventsList } from "@/data/events";

// Utility to check if current screen is at least md
const isMdUp = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px)").matches;

export default function EventsSection() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";
  const sectionRef = useRef<HTMLElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const asideColRef = useRef<HTMLDivElement>(null);

  const [stickyStyle, setStickyStyle] = useState<React.CSSProperties>({
    position: "relative",
  });

  useEffect(() => {
    function updateStickyState() {
      // If < md, always relative and no sticky - aside should be on top
      if (!isMdUp()) {
        setStickyStyle({
          position: "relative",
          top: "0",
          left: undefined,
          width: "100%",
          zIndex: undefined,
          bottom: undefined,
        });
        return;
      }

      // Only run sticky logic on md and above
      if (!sectionRef.current || !asideRef.current || !asideColRef.current)
        return;

      const section = sectionRef.current;
      const aside = asideRef.current;
      const col = asideColRef.current;

      const scrollY = window.scrollY;
      const offset = 100; // top offset for sticky
      const stopBefore = 50; // stop 50px before section ends

      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const asideHeight = aside.offsetHeight;
      const colRect = col.getBoundingClientRect();

      // When at the very top (initial load), use relative positioning to align with right side
      if (scrollY + offset <= sectionTop) {
        setStickyStyle({
          position: "relative",
          top: "0",
          width: "100%",
        });
      } else if (scrollY + offset + asideHeight > sectionBottom - stopBefore) {
        // NEAR SECTION END
        setStickyStyle({
          position: "absolute",
          bottom: `${stopBefore}px`,
          top: "auto",
          width: `${colRect.width}px`,
        });
      } else {
        // STICKY
        setStickyStyle({
          position: "fixed",
          top: `${offset}px`,
          left: `${colRect.left}px`,
          width: `${colRect.width}px`,
          zIndex: 20,
        });
      }
    }

    // Only add event listeners if md and above
    if (isMdUp()) {
      window.addEventListener("scroll", updateStickyState);
      window.addEventListener("resize", updateStickyState);
    }

    // Always run once on mount to set initial state
    updateStickyState();

    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        backgroundColor: "#4b4947",
        backgroundImage: "url('/images/what-happining-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "multiply",
        overflow: "visible",
      }}
    >
      {/* Top Border */}
      <div className="absolute left-0 w-full z-20 top-[-5px] sm:top-[-10px] md:top-[-15px] lg:top-[-25px] xl:top-[-35px] pointer-events-none">
        <Image
          src="/images/what-happen-border-top.png"
          alt=""
          width={1920}
          height={100}
          className="w-full object-contain"
          priority
        />
      </div>

      <div
        className="events-sticky-wrapper relative mx-auto w-[95%] lg:max-w-[90%] px-6 lg:px-8 py-14 z-10"
        style={{ overflow: "visible" }}
      >
        {/* Force items-start and ensure the grid container doesn't have overflow hidden */}
        {/* Below md: single column (aside on top, cards below). Above md: two columns with sticky */}
        <div
          className="events-sticky-wrapper grid grid-cols-1 md:grid-cols-[250px_2fr] lg:grid-cols-[320px_2fr] gap-10 md:gap-20 items-start"
          style={{ overflow: "visible" }}
        >
          {/* LEFT SIDE - STICKY FIX */}
          <div ref={asideColRef} className="relative w-full">
            <aside
              ref={asideRef}
              className="events-sticky-aside self-start space-y-6 h-fit"
              style={stickyStyle}
            >
              <h3 className="text-3xl leading-tight text-white font-semibold">
                What&apos;s Happening
                <br />
                at AOAP
              </h3>
              <p className="text-sm text-gray-200">
                Stay up to date with all the excitement happening in your
                favorite green spaces! With us, you&apos;re just a click away
                from discovering the unmissable events and unforgettable
                experiences.
              </p>
              <Link
                href={`/${locale}/events`}
                className="inline-flex items-center gap-2 font-semibold"
              >
                <Image
                  src="/icons/see-full-calendar.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-[8] h-[8] object-contain"
                />
                <span className="text-[#f39200] underline">
                  See Full Calendar
                </span>
              </Link>
            </aside>
          </div>

          {/* RIGHT SIDE (Cards) */}
          <div className="space-y-10">
            {eventsList.map((ev) => (
              <Link
                key={ev.id}
                href={`/${locale}/events/${ev.slug}`}
                className="block bg-white rounded-lg shadow-md overflow-visible hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-3 items-center pb-4">
                  <div className="w-[80px] py-2 bg-[#a07d64] -ml-[28px] text-white text-center rounded-l-lg rounded-b-lg shadow-lg z-10">
                    <div className="text-xs uppercase opacity-80">
                      {ev.month}
                    </div>
                    <div className="text-lg font-bold">{ev.days}</div>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 ml-2">
                    {ev.title}
                  </h4>
                </div>

                <div className="flex flex-col items-center md:flex-row md:flex gap-6 items-start p-4 pt-0">
                  <div className="w-[160px] md:w-[120px] lg:w-[160px] aspect-[3/4] relative rounded-md overflow-hidden border border-gray-100 shadow-sm shrink-0">
                    <Image
                      src={ev.poster}
                      alt={ev.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-5">
                    <ul className="text-sm text-gray-600 space-y-1">
                      {ev.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Image
                            src={b.icon}
                            alt=""
                            width={10}
                            height={10}
                            className="shrink-0 mt-1"
                          />
                          <span>{b.text}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {ev.description}
                    </p>
                    <CTAButton
                      text={"Book Your Event Ticket"}
                      isMobile={false}
                      className="w-fit"
                    />
                  </div>
                </div>
              </Link>
            ))}

            {/* Load More Events Button */}
            <div className={`flex justify-start pt-4 ${styles.loadMoreButton}`}>
              <CTAButton
                text={"Load More Events"}
                isMobile={false}
                bgColor="#FFFFFF"
                textColor="#494745"
                iconSrc="/images/svg/car.svg"
                iconBackgroundColor="transparent"
                iconWrapperClassName="border-2 border-[#F5A039] group-hover:border-white transition-colors"
                className="w-fit"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute left-0 w-full z-30 bottom-[-5px] sm:bottom-[-10px] md:bottom-[-15px] lg:bottom-[-25px] xl:bottom-[-35px] pointer-events-none">
        <Image
          src="/images/what-happen-border-bottom.png"
          alt=""
          width={1920}
          height={100}
          className="w-full object-contain"
        />
      </div>
    </section>
  );
}
