"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import CTAButtonV2 from "@/components/common/CTAButtonV2";

export default function Irswarning() {
  const router = useRouter();

  const handleBookCallClick = () => {
    router.push("/contact-us");
  };

  return (
    <section className="w-full">
      {/* Top border */}
      <Image
        src="/images/webp-images/top-dark.webp"
        alt="Top border"
        width={1200}
        height={120}
        className="w-full h-auto"
      />

      {/* Full-width background area between borders */}
      <div className="relative w-full bg-[url('/images/webp-images/forest-bg.webp')] bg-cover bg-center">
        {/* Dark overlay to increase background darkness */}
        <div className="absolute inset-0  bg-black/60" />

        {/* Vector lines background */}
        <Image
          src="/images/svg/itineraries/lines.svg"
          alt="Decorative vector lines"
          width={800}
          height={800}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-90"
        />

        <div className="relative z-20 mx-auto w-full max-w-md px-4 py-10">
          {/* Content */}
          <h2 className="text-center font-syne text-2xl font-semibold leading-tight text-white">
            The IRS Doesn&apos;t Wait.{" "}
            <span className="text-[var(--brand-orange)]">
              Neither Should You.
            </span>
          </h2>

          <p className="mt-3 text-center text-sm text-white/70">
            Every year you don&apos;t act is another six-figure check you
            don&apos;t get back. The structure is built. The resort is open. The
            legal framework is done.
          </p>

          {/* Best / Worst cards */}
          <div className="mt-6 space-y-4">
            {/* Best case */}
            <div className="flex min-h-[168px] flex-col rounded-2xl border border-[var(--brand-orange)]/90 bg-black/35 px-4 py-5">
              <h3 className="text-xl font-semibold text-[var(--brand-orange)]">
                BEST CASE
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                You find the move that puts six figures back in your pocket this
                year, turns your tax bill into an asset you own, and targets a
                23.96% return going forward.
              </p>
            </div>

            {/* Worst case */}
            <div className="flex min-h-[168px] flex-col rounded-2xl border border-white/15 bg-white/5 px-4 py-5">
              <h3 className="text-xl font-semibold text-white/70">
                Worst case
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                You spend 30 minutes. You learn how the structure works. You
                decide it&apos;s not for you.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="relative mt-8 flex flex-col items-center">
            <CTAButtonV2
              text="Book Your Call Now"
              variant="orange"
              iconSrc="/icons/arrow_forward.svg"
              onClick={handleBookCallClick}
              className="w-full max-w-xs"
              textClassName="text-sm font-medium"
              iconWrapperClassName="w-7 h-7"
              iconClassName="w-3.5 h-3.5"
            />

            <p className="mt-3 text-center text-xs font-medium text-[var(--color-white)]">
              Accredited investors only · $250K minimum
            </p>
          </div>
        </div>

        {/* Bottom border (kept inside so background reaches it) */}
        <Image
          src="/images/webp-images/bottom-dark.webp"
          alt="Bottom border"
          width={1200}
          height={120}
          className="relative z-20 -mt-px block w-full h-auto"
        />
      </div>
    </section>
  );
}
