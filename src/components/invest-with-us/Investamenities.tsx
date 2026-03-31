"use client";

import Image from "next/image";
import React from "react";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Car,
  Flag,
  Hammer,
  Mountain,
  PawPrint,
  Route,
  Target,
  Users,
  Utensils,
  Waves,
} from "lucide-react";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { useRouter } from "next/navigation";
import {
  INVEST_AMENITIES,
  INVEST_AMENITIES_ASSETS,
  INVEST_AMENITIES_COPY,
  INVEST_AMENITIES_STATS,
  type InvestAmenity,
  type InvestAmenityStat,
} from "@/lib/constants/investamenities";

function StatCard({ value, label }: InvestAmenityStat) {
  return (
    <div className="rounded-2xl border border-[var(--brand-orange)] bg-[var(--light-orange-100)] p-5">
      <div className="font-syne text-h3 font-semibold leading-h3 text-black">
        {value}
      </div>
      <div className="mt-1 font-poppins text-sm font-normal text-black/60">
        {label}
      </div>
    </div>
  );
}

const AMENITY_SVG_MAP: Record<string, string> = {
  "Polaris RZR Side-by-Sides": "/images/svg/polaris.svg",
  "Racing Clinics": "/images/svg/racing-clinics.svg",
  "Trail Rides": "/images/svg/trail-rides.svg",
  "3 Meals Daily": "/images/svg/three-meal.svg",
  Pool: "/images/svg/invest-pool.svg",
  "Go-Karts": "/images/svg/go-karts.svg",
  Archery: "/images/svg/archery.svg",
  "Axe Throwing": "/images/svg/axe.svg",
};

const AMENITY_ICON_MAP: Record<string, LucideIcon> = {
  "Polaris RZR Side-by-Sides": Car,
  "Racing Clinics": Flag,
  "Trail Rides": Route,
  "3 Meals Daily": Utensils,
  Pool: Waves,
  "Go-Karts": Car,
  Archery: Target,
  "Axe Throwing": Hammer,
  "Animal Encounters": PawPrint,
  "Official Polaris Adventures Partner": BadgeCheck,
  "Expert Management Team": Users,
};

function AmenityChip({ label }: InvestAmenity) {
  const Icon = AMENITY_ICON_MAP[label] ?? Mountain;
  const svgSrc = AMENITY_SVG_MAP[label];

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--brand-orange)] bg-white/40 px-2 py-1 font-poppins text-xs font-normal text-[var(--brand-black)] transition-all duration-200 hover:bg-[var(--light-peach)]/60">
      <span className="flex h-3 w-3 items-center justify-center ">
        {svgSrc ? (
          <Image
            src={svgSrc}
            alt=""
            width={10}
            height={10}
            className="h-2.5 w-2.5"
          />
        ) : (
          <Icon
            className="h-2.5 w-2.5 text-[var(--brand-black)]"
            aria-hidden="true"
          />
        )}
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </div>
  );
}

export default function Investamenities() {
  const router = useRouter();

  const handleBookCallClick = () => {
    router.push("/contact-us");
  };

  return (
    <section className="w-full bg-[var(--very-light-peach)] py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-10">
        <header className="text-center">
          <h2 className="font-syne text-3xl font-semibold leading-tight md:text-4xl">
            <span className="block text-[var(--brand-black)]">
              {INVEST_AMENITIES_COPY.titlePrefix}
            </span>
            <span className="-mt-1 block text-[var(--brand-orange)]">
              {INVEST_AMENITIES_COPY.titleHighlight}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md font-syne text-sm font-normal text-[var(--medium-gray)] md:text-base">
            {INVEST_AMENITIES_COPY.description}
          </p>
        </header>

        <div className="mt-10 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {INVEST_AMENITIES_STATS.map((stat) => (
            <StatCard key={`${stat.value}-${stat.label}`} {...stat} />
          ))}
        </div>

        <div className="mt-12 md:mt-14">
          <h3 className="font-syne text-center text-lg font-semibold leading-tight text-[var(--brand-orange-200)]">
            {INVEST_AMENITIES_COPY.amenitiesTitle}
          </h3>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {INVEST_AMENITIES.map((amenity) => (
              <AmenityChip key={amenity.label} {...amenity} />
            ))}
          </div>

          <div className="mt-10">
            <Image
              src={INVEST_AMENITIES_ASSETS.imageSrc}
              alt={INVEST_AMENITIES_ASSETS.imageAlt}
              width={1200}
              height={720}
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center">
          <CTAButtonV2
            text={INVEST_AMENITIES_COPY.ctaText}
            variant="orange"
            iconSrc={INVEST_AMENITIES_ASSETS.ctaArrowIconSrc}
            onClick={handleBookCallClick}
            className="w-full max-w-xs origin-center scale-75 rounded-full font-poppins text-sm font-medium transition-all duration-200"
          />

          <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
            Accredited investors only · $250K minimum
          </p>
        </div>
      </div>
    </section>
  );
}
