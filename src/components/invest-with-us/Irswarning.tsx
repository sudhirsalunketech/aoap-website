"use client";

import Image from "next/image";
import React from "react";
import { useRouter } from "next/navigation";
import CTAButtonV2 from "@/components/common/CTAButtonV2";

export default function Irswarning() {
  const router = useRouter();

  const handleBookCallClick = () => {
    router.push("/contact-us");
  };

  return (
    <section className="lg:hidden w-full">
      {/* Top border */}
      <Image
        src="/images/invest-with-us-images/top-dark.png"
        alt=""
        width={1200}
        height={120}
        className="w-full h-auto"
      />

      <div className="relative mx-auto w-full max-w-md px-4 py-10 bg-[var(--color-brand-bg)] overflow-hidden">
        {/* Black vector line background */}
        <Image
          src="/images/svg/itineraries/lines.svg"
          alt=""
          width={800}
          height={800}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        />

        <div className="relative">
          <h2 className="font-syne text-3xl font-semibold leading-tight text-center text-white">
            The IRS Doesn&apos;t Wait.{" "}
            <span className="text-[var(--brand-orange)]">
              Neither Should You.
            </span>
          </h2>

          <p className="mt-4 text-center text-sm font-normal text-white/70">
            Every year you don&apos;t act is another six-figure check you
            don&apos;t get back. The structure is built. The resort is open. The
            legal framework is done.
          </p>

          <div className="mt-8 space-y-5">
            {/* Best case */}
            <div className="rounded-2xl border border-[var(--brand-orange)] bg-black/35 px-5 py-6">
              <h3 className="font-poppins text-[var(--brand-orange)] text-xl font-semibold">
                BEST CASE
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                You find the move that puts six figures back in your pocket this
                year, turns your tax bill into an asset you own, and targets a
                23.96% return going forward.
              </p>
            </div>

            {/* Worst case */}
            <div className="rounded-2xl border border-white/20 bg-black/25 px-5 py-6">
              <h3 className="font-poppins text-white/45 text-xl font-semibold">
                Worst case
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/40">
                You spend 30 minutes. You learn how the structure works. You
                decide it&apos;s not for you.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center">
            <CTAButtonV2
              text="Book Your Call"
              variant="orange"
              iconSrc="/icons/arrow_forward.svg"
              onClick={handleBookCallClick}
              className="w-full max-w-sm"
              textClassName="text-sm font-medium"
            />

            <p className="mt-3 text-center text-xs font-medium text-[var(--color-white-60)]">
              Limited availability · Terms apply
            </p>
          </div>
        </div>
      </div>

      {/* Bottom border */}
      <Image
        src="/images/webp-images/bottom-dark.webp"
        alt=""
        width={1200}
        height={120}
        className="w-full h-auto"
      />
    </section>
  );
}
