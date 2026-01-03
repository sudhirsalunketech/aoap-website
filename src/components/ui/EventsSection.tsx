"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./styles/EventsSection.module.scss";
import CTAButton from "../common/CTAButton";

type Bullet = {
  text: string;
  icon: string;
};

type Event = {
  id: string;
  month: string;
  days: string;
  title: string;
  poster: string;
  bullets: Bullet[];
  description: string;
};

const events: Event[] = [
  {
    id: "e1",
    month: "Oct",
    days: "24-25",
    title: "Battle of The Bouncers 2025",
    poster: "/images/battle-of-boundry.png",
    bullets: [
      { text: "All Weekend", icon: "/icons/clock.svg" },
      {
        text: "42162 OK-127, Jay, OK 74346, United States",
        icon: "/icons/home-location.svg",
      },
      { text: "Promoter: Robbie Bryant", icon: "/icons/profile.svg" },
      { text: "Tickets: Starting at $20", icon: "/icons/tickets.svg" },
    ],
    description:
      "Battle of the Bouncers hits America's Outdoor Adventure Park Oct 24–25 in Jay, OK. Watch UTVs, rock bouncers, and even Barbie Jeep downhill racers face off head-to-head for $30,000 in prize money. Two vehicles, one course, chaos guaranteed.",
  },
  {
    id: "e2",
    month: "Dec",
    days: "4-7",
    title: "Traction",
    poster: "/images/battle-of-boundry.png",
    bullets: [
      { text: "All Weekend", icon: "/icons/clock.svg" },
      {
        text: "42162 OK-127, Jay, OK 74346, United States",
        icon: "/icons/home-location.svg",
      },
      { text: "Promoter: Robbie Bryant", icon: "/icons/profile.svg" },
      { text: "Tickets: Starting at $20", icon: "/icons/tickets.svg" },
    ],
    description:
      "Traction is the season finale, December 4–7 at America's Outdoor Adventure Park in Jay, Oklahoma, combining the NORES 'World's Toughest 12 Hour' endurance race and the Outlaw Short Course Racing Series into one unified event.",
  },
  {
    id: "e3",
    month: "Oct",
    days: "24-25",
    title: "Battle of The Bouncers 2025",
    poster: "/images/battle-of-boundry.png",
    bullets: [
      { text: "All Weekend", icon: "/icons/clock.svg" },
      {
        text: "42162 OK-127, Jay, OK 74346, United States",
        icon: "/icons/home-location.svg",
      },
      { text: "Promoter: Robbie Bryant", icon: "/icons/profile.svg" },
      { text: "Tickets: Starting at $20", icon: "/icons/tickets.svg" },
    ],
    description:
      "Battle of the Bouncers hits America's Outdoor Adventure Park Oct 24–25 in Jay, OK. Watch UTVs, rock bouncers, and even Barbie Jeep downhill racers face off head-to-head for $30,000 in prize money.",
  },
];

export default function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);
  const asideColRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  const [stickyStyle, setStickyStyle] = useState<React.CSSProperties>({
    position: "relative",
  });

  useEffect(() => {
    const handleScroll = () => {
      if (
        !sectionRef.current ||
        !asideRef.current ||
        !asideColRef.current ||
        !rightContentRef.current
      )
        return;

      // Only apply sticky on large screens
      if (window.innerWidth < 1024) {
        setStickyStyle({
          position: "relative",
        });
        return;
      }

      const section = sectionRef.current;
      const aside = asideRef.current;
      const col = asideColRef.current;
      const rightContent = rightContentRef.current;

      const scrollY = window.scrollY;
      const offset = 80; // top offset for sticky
      const padding = 24;

      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const asideHeight = aside.offsetHeight;
      const colRect = col.getBoundingClientRect();

      // Calculate when sticky should stop (when aside bottom would exceed section bottom)
      const currentScrollPosition = scrollY + offset;
      const stickyStopPoint = sectionBottom - asideHeight;

      if (currentScrollPosition < sectionTop + padding) {
        // BEFORE SECTION - normal position at top
        setStickyStyle({
          position: "absolute",
          top: `${padding}px`,
          width: `${colRect.width}px`,
        });
      } else if (currentScrollPosition >= stickyStopPoint) {
        // SECTION END - keep aside visible at bottom of section, don't overlap next section
        // Calculate position relative to the column container
        const colTop = col.offsetTop;
        const sectionBottomRelativeToCol = sectionBottom - colTop;
        // Position so aside bottom aligns with section bottom
        const topPosition = sectionBottomRelativeToCol - asideHeight;

        setStickyStyle({
          position: "absolute",
          top: `${Math.max(padding, topPosition)}px`,
          width: `${colRect.width}px`,
          zIndex: 20,
        });
      } else {
        // STICKY - in the middle of section
        setStickyStyle({
          position: "fixed",
          top: `${offset}px`,
          left: `${colRect.left}px`,
          width: `${colRect.width}px`,
          zIndex: 20,
        });
      }
    };

    // Use requestAnimationFrame for smooth updates
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      {/* Top Border Image - At the very edge */}
      <div
        className="absolute top-0 left-0 right-0 w-full h-auto z-30"
        style={{ margin: 0, padding: 0 }}
      >
        <Image
          src="/images/what-happen-border-top.png"
          alt=""
          width={1920}
          height={100}
          className="w-full object-contain"
          priority
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="relative grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start overflow-visible">
          {/* LEFT STICKY COLUMN */}
          <div ref={asideColRef} className="relative w-full">
            <aside
              ref={asideRef}
              style={{
                ...stickyStyle,
                top: "80px", // increased top offset for sticky
              }}
              className="pb-12" // added padding top and bottom
            >
              <h3 className="text-4xl leading-tight text-white font-semibold mb-4">
                What’s Happening
                <br />
                at AOAP
              </h3>

              <p className="text-sm text-gray-200 mb-6 max-w-[280px]">
                Stay up to date with all the excitement happening in your
                favorite green spaces! Discover unmissable events and
                unforgettable experiences.
              </p>

              <a
                href="#"
                className="inline-flex items-center gap-2 font-semibold"
              >
                <Image
                  src="/icons/see-full-calendar.svg"
                  alt=""
                  width={20}
                  height={20}
                />
                <span className="text-[var(--brand-orange)] underline">
                  See Full Calendar
                </span>
              </a>
            </aside>
          </div>

          {/* RIGHT SCROLLING CONTENT */}
          <div ref={rightContentRef} className="space-y-10 py-6">
            {events.map((ev) => (
              <div key={ev.id} className="relative">
                {/* Date badge */}
                <div className="bg-white rounded-lg shadow-md">
                  <div className="flex gap-3 items-center">
                    <div className="w-[80px] py-2 bg-[#a07d64] -ml-[20px] text-white text-center rounded-l-md rounded-b-md text-sm shadow">
                      <div className="text-sm">{ev.month}</div>
                      <div className="mt-1 text-md font-semibold">
                        {ev.days}
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 ">
                      {ev.title}
                    </h4>
                  </div>
                  <div className="flex flex-col gap-2 sm:grid grid-cols-[160px_1fr] gap-6 items-center px-2 py-2">
                    {/* Poster */}
                    <div className="w-[160px]">
                      <div className="rounded-md overflow-hidden border">
                        {ev.poster ? (
                          <Image
                            src={ev.poster}
                            alt={ev.title}
                            width={160}
                            height={220}
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-[160px] h-[220px] bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                            <span className="text-xs text-gray-600 text-center px-2">
                              Poster Placeholder
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-3">
                      <ul className="text-sm text-gray-600 space-y-2">
                        {ev.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Image
                              src={b.icon}
                              alt=""
                              width={10}
                              height={10}
                              className="shrink-0 mt-[2px]"
                            />
                            <span>{b.text}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-sm text-gray-700">{ev.description}</p>

                      <CTAButton
                        text={"Book Your Event Ticket"}
                        isMobile={false}
                        className="w-fit"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <CTAButton
              text={"Load More Events"}
              isMobile={false}
              bgColor="#FFFFFF"
              textColor="#000000"
              iconBackgroundColor="transparent"
              iconWrapperClassName="border border-[var(--brand-orange)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Border Image - At the very edge */}
      <div
        className="absolute bottom-0 left-0 right-0 w-full h-auto z-30"
        style={{ margin: 0, padding: 0 }}
      >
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
