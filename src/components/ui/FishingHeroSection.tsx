"use client";

import Image from "next/image";
import React from "react";

export default function FishingHeroSection() {
  return (
    <section className="relative w-full min-h-[1600px] sm:min-h-[950px] lg:min-h-[1000px] overflow-hidden">
      <Image
        src="/images/offers/fishing-bg.png"
        alt="Lake"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute -top-4 md:top-0 left-0 w-full pointer-events-none z-10">
        <Image
          src="/images/contactus-page-images/cloudbg.png"
          alt="Cloud overlay"
          width={1600}
          height={200}
          className="w-full h-[100px] sm:h-[140px] md:h-[200px] object-cover"
        />
      </div>

      <div className="relative z-20 max-w-[1150px] mx-auto px-6 pt-[99px] md:pt-[119px] text-center text-white">
        <div className="lg:hidden pt-12 flex flex-col items-center">
          <h1 className="text-2xl sm:text-3xl text-[#000000] font-semibold leading-[1.3] px-2">
            Catch a Real-Life Monster in{" "}
            <span className="text-[#000000]">the </span>
            <span className="text-[#F5A623]">Best Spot on Earth.</span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-light tracking-wide text-[#000000]">
            You aren&apos;t just going fishing you&apos;re going on a hunt for a
            prehistoric legend.
          </p>

          <div className="flex flex-col sm:flex-row sm:justify-center items-center sm:items-start gap-10 sm:gap-6 mt-10 w-full px-2">
            <div className="relative w-full max-w-[320px] sm:max-w-none sm:w-1/2 pb-[160px]">
              <div className="relative z-10">
                <Image
                  src="/images/offers/offer-image-2.png"
                  alt="Spoonbill"
                  width={380}
                  height={220}
                  className="w-full h-[180px] sm:h-[210px] object-cover rounded-xl border-2 border-[#F5A623]"
                />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 top-[116px] sm:top-[140px] w-[260px] sm:w-[88%] z-20 leading-[0]">
                <Image
                  src="/images/offers/top-vector-border.png"
                  alt="border"
                  width={300}
                  height={28}
                  className="w-full"
                />
                <div className="relative bg-[#2D4937] px-5 py-5 text-left">
                  <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />
                  <div className="relative z-10 text-white">
                    <p className="text-[10px] uppercase text-white/70">
                      The Legend
                    </p>
                    <h3 className="text-base font-semibold text-[#F5A623] mt-1">
                      The Spoonbill
                    </h3>
                    <p className="mt-2 text-xs leading-[1.7] text-white/90">
                      The Spoonbill is a giant fish that has been around since
                      the time of the dinosaurs! They can grow up to 100 pounds
                      and have a very cool &quot;paddle&quot; snout. They are
                      massive, they are strong, and they are one of the most
                      unique creatures in the water.
                    </p>
                  </div>
                </div>
                <Image
                  src="/images/offers/bottom-vector-border.png"
                  alt="border"
                  width={300}
                  height={28}
                  className="w-full"
                />
              </div>
            </div>

            <div className="relative w-full max-w-[320px] sm:max-w-none sm:w-1/2 pb-[240px]">
              <div className="relative z-10">
                <Image
                  src="/images/activities/pond-fishing.png"
                  alt="Grand Lake"
                  width={380}
                  height={220}
                  className="w-full h-[180px] sm:h-[210px] object-cover rounded-xl border-2 border-[#F5A623]"
                />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 top-[116px] sm:top-[140px] w-[260px] sm:w-[88%] z-20 leading-[0]">
                <Image
                  src="/images/offers/top-vector-border.png"
                  alt="border"
                  width={300}
                  height={28}
                  className="w-full"
                />
                <div className="relative bg-[#2D4937] px-5 py-5 text-left">
                  <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />
                  <div className="relative z-10 text-white">
                    <p className="text-[10px] uppercase text-white/70">
                      The Location
                    </p>
                    <h3 className="text-base font-semibold text-[#F5A623] mt-1">
                      Grand Lake, Oklahoma
                    </h3>
                    <p className="mt-2 text-xs leading-[1.7] text-white/90">
                      People travel from across the globe to visit Grand Lake.
                      Why? Because it is the Spoonbill Capital of the World.
                      With 46,000 acres of water and 1,300 miles of shoreline,
                      it is the perfect place for these giants to hide.
                    </p>
                  </div>
                </div>
                <Image
                  src="/images/offers/bottom-vector-border.png"
                  alt="border"
                  width={300}
                  height={28}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex justify-between items-start mt-8">
          <div className="relative w-[380px] pb-[280px] -mt-2">
            <div className="relative z-10">
              <Image
                src="/images/offers/offer-image-2.png"
                alt="Spoonbill"
                width={380}
                height={240}
                className="w-full h-[240px] object-cover rounded-xl border-2 border-[#F5A623]"
              />
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 top-[164px] w-[310px] z-20 leading-[0]">
              <Image
                src="/images/offers/top-vector-border.png"
                alt="border"
                width={310}
                height={28}
                className="w-full"
              />

              <div className="relative bg-[#2D4937] px-6 py-6 text-left">
                <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />

                <div className="relative z-10 text-white">
                  <p className="text-xs uppercase text-white/70">The Legend</p>

                  <h3 className="text-lg font-semibold text-[#F5A623] mt-1">
                    The Spoonbill
                  </h3>

                  <p className="mt-2 text-sm leading-[1.8] text-white/90">
                    The Spoonbill is a giant fish that has been around since the
                    time of the dinosaurs! They can grow up to 100 pounds and
                    have a very cool &quot;paddle&quot; snout. They are massive,
                    they are strong, and they are one of the most unique
                    creatures in the water.{" "}
                  </p>
                </div>
              </div>

              <Image
                src="/images/offers/bottom-vector-border.png"
                alt="border"
                width={310}
                height={28}
                className="w-full"
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-start text-center max-w-[460px] -mt-14">
            <h1 className="text-2xl md:text-[28px] text-[#000000] font-semibold leading-[1.3] whitespace-nowrap">
              Catch a Real-Life Monster in
            </h1>
            <h1 className="text-2xl md:text-[28px] text-[#000000] font-semibold leading-[1.3]">
              <span className="text-[#000000]">the </span>
              <span className="text-[#F5A623]">Best Spot on Earth.</span>
            </h1>

            <p className="mt-3 text-xs font-light tracking-wide text-[#000000]">
              You aren&apos;t just going fishing — you&apos;re going on a hunt
              for a prehistoric legend.
            </p>
          </div>

          <div className="relative w-[380px] pb-[280px] mt-17">
            <div className="relative z-10">
              <Image
                src="/images/activities/pond-fishing.png"
                alt="Grand Lake"
                width={380}
                height={240}
                className="w-full h-[240px] object-cover rounded-xl border-2 border-[#F5A623]"
              />
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 top-[164px] w-[310px] z-20 leading-[0]">
              <Image
                src="/images/offers/top-vector-border.png"
                alt="border"
                width={310}
                height={28}
                className="w-full"
              />

              <div className="relative bg-[#2D4937] px-6 py-6 text-left">
                <div className="absolute inset-0 bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat opacity-60" />

                <div className="relative z-10 text-white">
                  <p className="text-xs uppercase text-white/70">
                    The Location
                  </p>

                  <h3 className="text-lg font-semibold text-[#F5A623] mt-1">
                    Grand Lake, Oklahoma
                  </h3>

                  <p className="mt-2 text-sm leading-[1.8] text-white/90">
                    People travel from across the globe to visit Grand Lake.
                    Why? Because it is the Spoonbill Capital of the World. With
                    46,000 acres of water and 1,300 miles of shoreline, it is
                    the perfect place for these giants to hide.
                  </p>
                </div>
              </div>

              <Image
                src="/images/offers/bottom-vector-border.png"
                alt="border"
                width={310}
                height={28}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 lg:mt-16 flex justify-center px-2 sm:px-4">
          <div className="w-full max-w-[1000px] bg-[#F5F1E6] rounded-[18px] border border-[var(--brand-orange)] px-4 sm:px-6 md:px-10 py-4 md:py-5">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-8">
              <div className="sm:w-[42%] text-left">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/megaphone.gif"
                    alt="Megaphone"
                    width={40}
                    height={40}
                    className="w-8 h-8"
                    unoptimized
                  />
                  <h4 className="text-sm font-semibold text-[#2F2F2F]">
                    The AOAP Advantage:
                  </h4>
                </div>

                <p className="text-sm font-semibold text-[#2F2F2F] mt-1 max-w-[420px] ml-11">
                  From our docks at AOAP, you are just minutes away from the
                  deep channels where these monsters live. You don&apos;t have
                  to travel far to find the adventure of a lifetime. You&apos;re
                  already there.
                </p>
              </div>

              <div className="sm:hidden w-full h-[1px] bg-[#D8D2C6]"></div>
              <div className="hidden sm:block w-[1px] self-stretch bg-[#D8D2C6] shrink-0"></div>

              <div className="sm:w-[55%] text-left">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/marker-lines.gif"
                    alt="accent"
                    width={40}
                    height={40}
                    className="w-8 h-8"
                    unoptimized
                  />
                  <h4 className="text-sm font-semibold text-[var(--brand-orange)]">
                    Fun fact
                  </h4>
                </div>

                <p className="text-sm font-semibold text-[#2F2F2F] mt-1 max-w-[420px] ml-11">
                  Catching a Spoonbill is a team effort. When you finally pull
                  that 80-pound giant to the boat, it&apos;s a victory for
                  everyone on board.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
