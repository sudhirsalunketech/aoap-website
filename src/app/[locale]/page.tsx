"use client";

import React, { useEffect, useState } from "react";

import { Link } from "@/i18n/navigation";

/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsLoggedIn(true);
    }
  }, []);

  const signout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <main className="min-h-dvh bg-white text-gray-900">
      {/* Top Announcement Bar */}
      <div className="w-full bg-gray-900 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9 text-[13px]">
          <p className="truncate">
            Grand Opening Offer: Stay 2 nights, get the 3rd night free. Limited
            period!
          </p>
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#"
              className="underline underline-offset-2 hover:opacity-90"
            >
              Download Brochure
            </a>
            <select
              aria-label="Language"
              className="bg-transparent/0 focus:outline-none"
            >
              <option>EN</option>
              <option>HI</option>
            </select>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="size-8 rounded-md bg-gray-900" />
            <span className="sr-only">AOAP Home</span>
          </a>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="hover:text-gray-900 text-gray-600">
              Stay
            </a>
            <a href="#" className="hover:text-gray-900 text-gray-600">
              Drive
            </a>
            <a href="#" className="hover:text-gray-900 text-gray-600">
              Experiences
            </a>
            <a href="#" className="hover:text-gray-900 text-gray-600">
              Events
            </a>
            <a href="#" className="hover:text-gray-900 text-gray-600">
              About
            </a>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            {!isLoggedIn ? (
              <Link
                href="/login"
                className="rounded-lg border px-3 py-1.5 text-sm"
              >
                Sign in
              </Link>
            ) : (
              <button
                onClick={signout}
                className="cursor-pointer rounded-lg border px-3 py-1.5 text-sm"
              >
                Sign out
              </button>
            )}
            <button className="rounded-lg bg-gray-900 text-white px-3 py-1.5 text-sm">
              Book now
            </button>
          </div>
        </div>

        {/* Booking Bar */}
        <div className="border-t">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-3">
            <form className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
              <input
                className="col-span-2 md:col-span-1 rounded-lg border px-3 py-2 text-sm"
                placeholder="Destination / Property"
              />
              <input
                className="rounded-lg border px-3 py-2 text-sm"
                placeholder="Check-in"
              />
              <input
                className="rounded-lg border px-3 py-2 text-sm"
                placeholder="Check-out"
              />
              <select className="rounded-lg border px-3 py-2 text-sm">
                <option>2 Adults</option>
                <option>3 Adults</option>
                <option>Family</option>
              </select>
              <button className="rounded-lg bg-gray-900 text-white px-3 py-2 text-sm">
                Search
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative">
        <div className="mx-auto max-w-[1200px] px-0 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/6] w-full overflow-hidden rounded-none sm:rounded-2xl bg-gray-200">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            {/* Left social rail */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-2">
              {["F", "T", "Y", "I"].map((s) => (
                <button
                  key={s}
                  className="size-9 rounded-full bg-white/90 text-gray-900 text-xs font-semibold"
                >
                  {s}
                </button>
              ))}
            </div>
            {/* Right floating icon */}
            <button className="absolute right-3 bottom-3 size-9 rounded-full bg-white/90 text-gray-900 text-xs font-semibold">
              +
            </button>
            {/* Copy */}
            <div className="absolute left-6 top-6 sm:left-10 sm:top-10 max-w-[520px] text-white">
              <p className="text-sm opacity-90">Limited Time Offer</p>
              <h1 className="mt-2 text-2xl sm:text-4xl font-semibold leading-tight">
                Stay 2 Nights, Get the 3rd Night FREE
              </h1>
              <p className="mt-2 text-sm sm:text-base opacity-90">
                on cabins, RV & tent sites
              </p>
              <button className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900">
                Book Offer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Promo strip */}
      <section className="py-10">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 grid grid-cols-[120px_1fr] items-center gap-5">
          <div className="aspect-square rounded-xl bg-gray-200" />
          <div>
            <p className="text-[12px] uppercase tracking-wide text-gray-500">
              Limited-period campaign
            </p>
            <h2 className="mt-1 text-xl font-semibold">
              Flat 10% OFF on all Cabin stays
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Use code AOAP10 • Valid on Fri–Sun • Min. 2-night stay
            </p>
            <div className="mt-3 flex gap-3">
              <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white">
                Book now
              </button>
              <button className="rounded-lg border px-4 py-2 text-sm">
                Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Experience strip */}
      <section className="py-6">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl font-semibold">
            Gearhead Getaways · 3–5 Day Off‑Road Experience
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Guided trails, recovery workshops, camp nights & more
          </p>
          <div className="mt-3">
            <button className="rounded-lg border px-4 py-2 text-sm">
              View Itinerary
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <article
                key={i}
                className="flex h-full flex-col rounded-2xl border bg-white p-3"
              >
                <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
                <h4 className="mt-3 text-sm font-semibold">Package {i + 1}</h4>
                <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                  Short blurb explaining the experience and what’s included.
                </p>
                <button className="mt-auto w-full rounded-lg border px-3 py-2 text-sm">
                  Explore
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stories grid */}
      <section className="py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-xl font-semibold">
            Real Stories. Happy Adventures.
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <article
                key={i}
                className="flex h-full flex-col rounded-2xl border bg-white p-3"
              >
                <div className="aspect-[4/3] rounded-xl bg-gray-200" />
                <h4 className="mt-3 text-sm font-semibold">Story headline</h4>
                <p className="mt-1 text-sm text-gray-600 line-clamp-3">
                  Small description from guest about their stay and trails.
                </p>
                <button className="mt-auto w-fit rounded-lg px-3 py-1.5 text-sm underline">
                  Read more
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What's happening list */}
      <section className="py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-[280px_1fr]">
          <div>
            <h3 className="text-lg font-semibold">What’s happening at AOAP</h3>
            <a className="mt-2 inline-block text-sm underline" href="#">
              See full calendar
            </a>
          </div>
          <div className="space-y-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <article
                key={i}
                className="grid grid-cols-[72px_1fr] gap-4 rounded-2xl bg-gray-100 p-4"
              >
                <div className="flex h-full flex-col items-center justify-center rounded-xl bg-white text-center">
                  <span className="text-xl font-semibold">{10 + i}</span>
                  <span className="text-xs text-gray-600">Oct</span>
                </div>
                <div className="grid grid-cols-[1fr_140px] gap-4">
                  <div>
                    <h4 className="text-sm font-semibold">
                      Event name {i + 1}
                    </h4>
                    <p className="mt-1 text-sm text-gray-600 line-clamp-3">
                      Short info — timings, who should join, & highlights.
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 rounded-xl bg-gray-300" />
                    <button className="absolute bottom-2 right-2 rounded-lg bg-gray-900 px-3 py-1.5 text-xs text-white">
                      Book Tickets
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram grid */}
      <section className="py-10">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-sm font-medium">Join our community!</h3>
          <p className="text-lg font-semibold">@aaooffroad</p>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-md bg-gray-200" />
            ))}
          </div>
        </div>
      </section>

      {/* Top amenities */}
      <section className="py-10">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-lg font-semibold">Top Amenities</h3>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-md bg-gray-700 text-white p-4 flex items-end"
              >
                Amenity {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <button className="rounded-lg border px-4 py-2 text-sm">
              See all amenities
            </button>
          </div>
        </div>
      </section>

      {/* 3D Walkthrough Banner */}
      <section className="py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/5] w-full rounded-2xl bg-gray-200 flex items-center justify-center text-gray-600">
            Take the 3D Walkthrough Tour
          </div>
        </div>
      </section>

      {/* Experience a full day */}
      <section className="py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-[1fr_360px]">
          <div className="rounded-2xl bg-gray-200 aspect-[16/7]" />
          <div className="space-y-3">
            <h3 className="text-center md:text-left text-lg font-semibold">
              Experience a Full Day of Fun, Thrills, and Relaxation — All in One
              Pass!
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-xl bg-gray-200" />
              ))}
            </div>
            <p className="text-sm text-gray-600">
              Single affordable day pass. No hidden fees.
            </p>
            <button className="rounded-lg border px-4 py-2 text-sm">
              See what’s included
            </button>
          </div>
        </div>
      </section>

      {/* Not sure where to start */}
      <section className="py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-[1fr_520px]">
          <div className="rounded-2xl border p-4">
            <h3 className="text-lg font-semibold">Not sure where to start?</h3>
            <p className="mt-1 text-sm text-gray-600">
              We’ll recommend the perfect stay & activities based on your
              interests.
            </p>
            <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select className="rounded-lg border px-3 py-2 text-sm">
                <option>Trip Type</option>
              </select>
              <select className="rounded-lg border px-3 py-2 text-sm">
                <option>Group Size</option>
              </select>
              <select className="rounded-lg border px-3 py-2 text-sm sm:col-span-2">
                <option>Preferred Activities</option>
              </select>
              <input
                className="rounded-lg border px-3 py-2 text-sm sm:col-span-2"
                placeholder="Email address"
              />
              <button className="rounded-lg bg-gray-900 text-white px-4 py-2 text-sm w-fit">
                Get Guide
              </button>
            </form>
          </div>
          <div className="rounded-2xl bg-gray-200 aspect-[16/7]" />
        </div>
      </section>

      {/* Help Center */}
      <section className="py-10">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-lg font-semibold">Help Center</h3>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              "Booking & Cancel",
              "Amenities & Rules",
              "Location & Access",
              "Support",
            ].map((t) => (
              <div key={t} className="rounded-xl border p-4">
                <p className="text-sm font-medium">{t}</p>
                <button className="mt-3 rounded-lg border px-3 py-1.5 text-xs">
                  See FAQs
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-10">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gray-100 p-5 text-center">
            <h3 className="text-lg font-semibold">Let’s Stay Connected</h3>
            <p className="mt-1 text-sm text-gray-600">
              Get offers, trail updates, and event alerts in your inbox.
            </p>
            <form className="mt-4 mx-auto grid max-w-[520px] grid-cols-[1fr_auto] gap-2">
              <input
                className="rounded-lg border px-3 py-2 text-sm"
                placeholder="Your email"
              />
              <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-4">
          <div>
            <div className="size-10 rounded-md bg-white" />
            <p className="mt-3 text-sm text-gray-300">
              Adventure Offroad & Adventure Park
            </p>
          </div>
          {["Stay", "Experiences", "Resources", "Legal"].map((h, idx) => (
            <div key={idx}>
              <h4 className="text-sm font-semibold">{h}</h4>
              <ul className="mt-3 space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:underline">
                    Item one
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Item two
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Item three
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between text-xs text-gray-300">
            <p>© {new Date().getFullYear()} AOAP</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:underline">
                Privacy
              </a>
              <a href="#" className="hover:underline">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
