"use client";

import Image from "next/image";
import styles from "./styles/EventsSection.module.scss";

const bgTexture = ""; // Removed invalid path
const posterSample = ""; // Removed invalid path - use placeholder

const events = [
  {
    id: "e1",
    month: "Oct",
    days: "24-25",
    title: "Battle of The Bouncers 2025",
    poster: posterSample,
    bullets: [
      "All Weekend",
      "42162 OK-127, Jay, OK 74346, United States",
      "Promoter: Robbie Bryant",
      "Tickets: Starting at $20",
    ],
    description:
      "Battle of the Bouncers hits America's Outdoor Adventure Park Oct 24–25 in Jay, OK. Watch UTVs, rock bouncers, and even Barbie Jeep downhill racers face off head-to-head for $30,000 in prize money. Two vehicles, one course, chaos guaranteed.",
  },
  {
    id: "e2",
    month: "Dec",
    days: "4-7",
    title: "Traction",
    poster: posterSample,
    bullets: [
      "All Weekend",
      "42162 OK-127, Jay, OK 74346, United States",
      "Promoter: Robbie Bryant",
      "Tickets: Starting at $20",
    ],
    description:
      "Traction is the season finale, December 4–7 at America's Outdoor Adventure Park in Jay, Oklahoma, combining the NORES 'World's Toughest 12 Hour' endurance race and the Outlaw Short Course Racing Series into one unified event.",
  },
  {
    id: "e3",
    month: "Oct",
    days: "24-25",
    title: "Battle of The Bouncers 2025",
    poster: posterSample,
    bullets: [
      "All Weekend",
      "42162 OK-127, Jay, OK 74346, United States",
      "Promoter: Robbie Bryant",
      "Tickets: Starting at $20",
    ],
    description:
      "Battle of the Bouncers hits America's Outdoor Adventure Park Oct 24–25 in Jay, OK. Watch UTVs, rock bouncers, and even Barbie Jeep downhill racers face off head-to-head for $30,000 in prize money.",
  },
];

export default function EventsSection() {
  return (
    <section className={styles.section}>
      {/* textured background */}
      {bgTexture && (
        <div
          className={styles.backgroundTexture}
          data-bg-texture
          style={
            { "--bg-texture-url": `url(${bgTexture})` } as React.CSSProperties
          }
        />
      )}

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
          {/* Left intro column */}
          <aside className="pt-6">
            <h3 className="text-4xl leading-tight text-white font-semibold mb-4">
              What’s Happening
              <br />
              at AOAP
            </h3>
            <p className="text-sm text-gray-200 mb-6 max-w-[280px]">
              Stay up to date with all the excitement happening in your favorite
              green spaces! With us, you’re just a click away from discovering
              the unmissable events and unforgettable experiences.
            </p>

            <a
              className="inline-flex items-center gap-2 text-[#F7A840] font-semibold"
              href="#"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3M16 7V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z"
                />
              </svg>
              See Full Calendar
            </a>
          </aside>

          {/* Events list column */}
          <div className="space-y-10 py-6">
            {events.map((ev) => (
              <div key={ev.id} className="relative">
                {/* Date pill */}
                <div className="absolute -left-8 -top-6 z-20">
                  <div className="bg-[#a07d64] text-white rounded-md px-3 py-2 text-sm font-semibold shadow">
                    <div className="text-xs">{ev.month}</div>
                    <div className="mt-1 text-sm">{ev.days}</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 pl-8 grid grid-cols-[160px_1fr] gap-6 items-start">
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
                          <span className="text-gray-600 text-xs text-center px-2">
                            Poster Placeholder
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">
                      {ev.title}
                    </h4>

                    <ul className="text-sm text-gray-600 space-y-2 mb-4">
                      {ev.bullets.map((b, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <svg
                            className="w-4 h-4 text-green-600 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-sm text-gray-700 mb-4">
                      {ev.description}
                    </p>

                    <div className="flex items-center gap-4">
                      <button className="inline-flex items-center gap-3 bg-[#F7A840] text-white rounded-full px-4 py-2 text-sm shadow">
                        <span>Book Your Event Ticket</span>
                        <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-white/20">
                          <svg
                            className="h-4 w-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Load more button center */}
            <div className="flex justify-center mt-6">
              <button className="inline-flex items-center gap-3 bg-white rounded-full px-5 py-2 shadow text-sm">
                <span>Load More Events</span>
                <span className="inline-flex items-center justify-center h-7 w-7 rounded-full border">
                  <svg
                    className="h-4 w-4 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
