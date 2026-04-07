"use client";

import Image from "next/image";
import Logo from "@/components/ui/Logo";
import { PHONE_NUMBER } from "@/lib/constants/common";

export default function ServerError500() {
  return (
    <main className="h-screen overflow-hidden flex flex-col">
      <div className="w-full py-3 rounded-b-xl flex items-center shrink-0 !shadow-[0px_4px_4px_0px_#0000001A] max-md:px-3">
        <Logo variant="black" width={140} height={36} wrapInLink={false} />
      </div>

      <div className="flex-1 min-h-0 flex flex-col items-center mt-12 md:mt-20 px-4 md:px-6 text-center">
        <Image
          src="/images/maintenance.gif"
          alt="Maintenance"
          width={180}
          height={180}
          className="mb-3 object-contain max-h-[90px] md:max-h-[140px] w-auto"
          unoptimized
        />

        <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-[var(--brand-black)] leading-tight">
          We&apos;re Under Maintenance
        </h1>

        <p className="max-w-[520px] text-sm md:text-base text-[var(--brand-black)] mt-2">
          Our website is currently undergoing scheduled maintenance to improve
          your experience. We&apos;ll be back shortly.
        </p>
      </div>

      <Image
        src="/images/error-bg.webp"
        alt=""
        width={1920}
        height={700}
        priority
        className="w-full absolute bottom-14 md:bottom-10 left-0 object-contain shrink-0"
      />

      <div className="w-full bg-[var(--surface-bg-1)] py-2 md:py-3 shrink-0">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-8">
          <p className="text-[11px] md:text-xs text-gray-600">
            For offline bookings, please call us at
          </p>
          <a
            href={`tel:${PHONE_NUMBER.replace(/\D/g, "")}`}
            className="text-base font-medium text-[var(--brand-orange)]!"
          >
            {PHONE_NUMBER}
          </a>
        </div>
      </div>
    </main>
  );
}
