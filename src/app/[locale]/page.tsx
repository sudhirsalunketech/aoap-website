"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Image from "next/image";

/**
 * AOAP – Wireframe – Homepage – Compressed
 * Exact HTML + Tailwind-only implementation (no shadcn components).
 * Mobile-first with sensible breakpoints. Replace gray blocks with images.
 */

export default function AoapHomepageCompressed() {

  return (
    <div className="flex min-h-dvh bg-transparent text-gray-900 font-syne">
      <div className="flex flex-col" style={{backgroundColor: '#2D2C2A'}}>
        <Sidebar />
      </div>
      <main className="flex-1 flex flex-col">
      {/* Top Announcement Bar */}
        <div className="text-white" style={{backgroundColor: '#2D2C2A', width: '100%'}}>
        <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-4 h-9" style={{fontSize: 9}}>
          {/* Megaphone Icon */}
          <svg className="w-4 h-4" fill="#FF6B35" viewBox="0 0 24 24">
            <path d="M3 9v2a6.001 6.001 0 006 6c1.647 0 3.155-.825 4.043-2.089L15 19l-4-5H5l-2-5zm18 .5c0 1.38-1.12 2.5-2.5 2.5h-9c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5h9c1.38 0 2.5 1.12 2.5 2.5z"/>
          </svg>
          
          {/* All ATV Trails Open */}
          <span>All ATV Trails Open</span>
          
          {/* Right arrow icon */}
          <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="1"/>
            <path d="M8 12l4-3 4 3" fill="white" transform="rotate(90 12 12)"/>
          </svg>
          
          {/* Lazy River Open */}
          <span>Lazy River Open</span>
          
          {/* Right arrow icon */}
          <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="1"/>
            <path d="M8 12l4-3 4 3" fill="white" transform="rotate(90 12 12)"/>
          </svg>
          
          {/* Cabins 70% Booked */}
          <span>Cabins 70% Booked</span>
        </div>
      </div>


      {/* Booking Widget - centered below navbar */}
      <section className="sticky top-22 z-30">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div
            className="mt-1 shadow flex items-center justify-between mx-auto"
            style={{ width: 600, height: 56, flexShrink: 0, borderRadius: 40, background: '#FFF', fontSize: 9 }}
          >
            {/* Left block: nights + date range */}
            <div className="flex items-center gap-3 pl-6 py-3 flex-1">
              <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3M4 11h16M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
              </svg>
              <div className="flex flex-col">
                <span className="uppercase tracking-wide text-gray-700 text-sm" style={{fontSize: '10px'}}>1 Night</span>
                <span className="text-gray-900" style={{fontSize: '12px'}}>Mon, Sep 15 – Tue, Sep 16</span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-10 w-px bg-gray-300" />

            {/* Guests */}
            <div className="flex items-center gap-3 px-6 py-3 flex-1">
              <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4 7c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4Z" />
              </svg>
              <div className="flex flex-col">
                <span className="uppercase tracking-wide text-gray-700" style={{fontSize: '10px'}}>No. of Guests</span>
                <span className="text-gray-500" style={{fontSize: '12px'}}>Add Guests</span>
              </div>
            </div>

            {/* CTA */}
            <button
              className="mr-2 my-2 rounded-full text-white pl-5 pr-2 py-1.5 flex items-center gap-3"
              style={{ backgroundColor: '#2D2C2A' }}
            >
              <span style={{ fontSize: '12px', fontWeight: 400 }}>Check Availability</span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-white/40">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Hero Banner — video with navbar inside */}
      <section className="relative h-[800px] overflow-hidden -mt-16">
        {/* Video background */}
        <video
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        {/* Navbar/Header over video */}
        <header className="relative z-20">
          <div className="max-w-[1200px] ml-1 sm:ml- lg:ml-6 px-2 sm:px-4 lg:px-6 h-16 flex items-center gap-8">
            {/* Logo */}
            <a href="#" className="flex items-center gap-9 -ml-1">
              <Image 
                src="/AOA-icon-white-text-transparent.png" 
                alt="AOAP Logo" 
                width={48}
                height={48}
                className="h-12 w-auto -ml-2"
              />
              <span className="sr-only">AOAP Home</span>
            </a>
            {/* Nav */}
            <nav className="hidden md:flex items-center" style={{gap: '40px'}}>
              <a href="#" className="text-white flex items-center gap-1" style={{fontFamily: 'Poppins', fontSize: '11px', fontWeight: 400, lineHeight: '18px'}}>
                Experiences
                <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
              <a href="#" className="text-white flex items-center gap-1" style={{fontFamily: 'Poppins', fontSize: '11px', fontWeight: 400, lineHeight: '18px'}}>
                Stays
                <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
              <a href="#" className="text-white" style={{fontFamily: 'Poppins', fontSize: '11px', fontWeight: 400, lineHeight: '18px'}}>
                Rentals
              </a>
              <a href="#" className="text-white" style={{fontFamily: 'Poppins', fontSize: '11px', fontWeight: 400, lineHeight: '18px'}}>
                Food & Beverage
              </a>
              <a href="#" className="text-white flex items-center gap-1" style={{fontFamily: 'Poppins', fontSize: '11px', fontWeight: 400, lineHeight: '18px'}}>
                The Resort
                <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
            </nav>
            <div className="ml-auto flex items-center gap-4" style={{fontSize: 14}}>
              {/* Search Icon */}
              <button className="text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              {/* Login Section */}
              <button className="flex items-center gap-2 text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span style={{fontFamily: 'Poppins', fontSize: '10px'}}>LOGIN</span>
              </button>
              {/* Book My Experience Button */}
              <button className="flex items-center gap-2 rounded-full px-6 py-2 text-white" style={{backgroundColor: '#EB8912', fontFamily: 'Poppins', fontSize: '12px', fontWeight: 600}}>
                Book My Experience
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              {/* Language Selector */}
              <button className="flex items-center gap-1 text-white" style={{fontFamily: 'Poppins', fontSize: '13px'}}>
                <span>EN</span>
                <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Copy, positioned over the video */}
        <div className="absolute left-6 top-6 sm:left-10 sm:top-50 max-w-[520px] text-white z-10">
          <p className="text-sm opacity-90 font-syne">Adventure Awaits. All-Inclusive. All Fun.</p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-semibold leading-tight font-syne">
            Stay 2 Nights, Get the 3rd Night FREE
          </h1>
          <p className="mt-2 text-sm sm:text-base opacity-90 font-syne">Limited-time offer, don’t miss your chance to book.</p>
          <button className="mt-4 rounded-full bg-white px-4 py-1 text-base font-semibold text-gray-900 flex items-center gap-3">
            
            
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full" style={{ backgroundColor: '#EB8912' }}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5l7 7-7 7" transform="translate(2, 0)" />
              </svg>
            </span>
          </button>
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
    </div>
  );
}
