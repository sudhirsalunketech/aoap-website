"use client";

import Image from "next/image";
import styles from "./styles/EventsSection.module.scss";
import CTAButton from "../common/CTAButton";

const bgTexture = ""; // optional background texture
const posterSample = ""; // optional poster image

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
  return (
    <section className={styles.section}>
      {/* Background texture */}
      {bgTexture && (
        <div
          className={styles.backgroundTexture}
          style={
            { "--bg-texture-url": `url(${bgTexture})` } as React.CSSProperties
          }
        />
      )}

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
          {/* Left column */}
          <aside className="pt-6">
            <h3 className="text-4xl leading-tight text-white font-semibold mb-4">
              What’s Happening
              <br />
              at AOAP
            </h3>

            <p className="text-sm text-gray-200 mb-6 max-w-[280px]">
              Stay up to date with all the excitement happening in your favorite
              green spaces! Discover unmissable events and unforgettable
              experiences.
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

          {/* Events list */}
          <div className="space-y-10 py-6">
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
                      {/* Bullet list */}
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

            {/* Load more */}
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
    </section>
  );
}
