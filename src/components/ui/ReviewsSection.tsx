"use client";

import CTAButton from "@/components/ui/CTAButton";
import Image from "next/image";

type Review = {
  id: string;
  name: string;
  date: string;
  headline: string;
  placeholder: string;
  profileImage: string;
  variant?: "dark" | "warm";
};

const reviews: Review[] = [
  {
    id: "1",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    variant: "dark",
  },
  {
    id: "2",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    variant: "dark",
  },
  {
    id: "3",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    variant: "dark",
  },
  {
    id: "4",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    variant: "warm",
  },
  {
    id: "5",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    variant: "dark",
  },
  {
    id: "6",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    variant: "warm",
  },
];

export default function ReviewsSection() {
  const left = reviews.slice(0, 3);
  const right = reviews.slice(3, 6);

  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 items-center">
          {/* Left column */}
          <div className="flex flex-col items-start gap-10 lg:gap-30">
            {left.map((r, index) => (
              <ReviewCard
                key={r.id}
                review={r}
                align={index === 2 ? "center-left" : "left"}
              />
            ))}
          </div>

          {/* Center Column */}
          <div className="flex flex-col items-center text-center px-0 lg:px-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2E2E2E] mb-4 leading-tight">
              Real Stories.
              <br />
              Happy Adventures!
            </h2>
            <p className="max-w-[380px] text-sm sm:text-base text-gray-500 leading-relaxed mb-8">
              Every adventure tells a story — and our guests tell the best ones.
              From first-time explorers to returning adventurers, hear what
              people love most about their all-inclusive escape at America{"'"}s
              Outdoor Adventure Park.
            </p>
            <button className="group flex items-center gap-4 rounded-full bg-[#F7A840] px-7 py-3 text-sm font-semibold text-white shadow-[0_15px_45px_rgba(247,168,64,0.35)] transition-transform hover:-translate-y-0.5">
              <span>Load More Reviews</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#F7A840]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    d="M3 16h18l-2 4H5l-2-4Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="7" cy="20" r="1.2" />
                  <circle cx="17" cy="20" r="1.2" />
                </svg>
              </span>
            </button>
          </div>

          {/* Right column */}
          <div className="flex flex-col items-end gap-12 lg:gap-30 lg:pt-30">
            {right.map((r, index) => (
              <ReviewCard
                key={r.id}
                review={r}
                align={index === 2 ? "center-right" : "right"}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap");
      `}</style>
    </section>
  );
}

function ReviewCard({
  review,
  align = "center",
}: {
  review: Review;
  align?: "left" | "right" | "center" | "center-left" | "center-right";
}) {
  const isWarm = review.variant === "warm";
  const cardBg = isWarm ? "bg-[#B47855]" : "bg-[#2D261C]";
  const accentText = isWarm ? "text-white" : "text-[#F7A840]";
  const accentBorder = isWarm ? "border-white" : "border-[#F7A840]";
  const badgeClasses = isWarm
    ? "bg-white text-[#B47855]"
    : "bg-[#F7A840] text-white";

  const alignmentClasses =
    align === "left"
      ? "self-start mr-auto ml-4 lg:ml-8"
      : align === "right"
        ? "self-end ml-auto"
        : align === "center-left"
          ? "self-start mr-auto ml-12 lg:ml-16"
          : align === "center-right"
            ? "self-end ml-auto mr-24 lg:mr-32"
            : "self-center mx-auto";

  return (
    <div className={`relative w-full max-w-[286px] ${alignmentClasses}`}>
      {/* Base card */}
      <div
        className={`${cardBg} relative rounded-[12px] pt-30 pb-6 px-5 text-white shadow-[0_16px_36px_rgba(0,0,0,0.18)] overflow-hidden`}
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-20 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          style={{ transform: "rotate(8deg)" }}
        >
          <defs>
            <pattern
              id={`wave-${review.id}`}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 12 Q5 4 10 12 T20 12"
                stroke="#FFFFFF"
                strokeWidth="0.8"
                fill="none"
                strokeOpacity="0.08"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill={`url(#wave-${review.id})`} />
        </svg>

        <div className="relative z-10">
          <p className="text-sm font-medium leading-relaxed mb-2 opacity-95">
            {review.headline}
          </p>
          <p className="text-xs text-white/75 mb-4">{review.placeholder}</p>
          <div className="pt-2">
            <CTAButton
              text="READ FULL STORY"
              bgColor="transparent"
              textColor="#FFFFFF"
              isMobile={false}
              icon={
                <Image
                  src="/images/svg/book-your-section-image/arrow_forward.svg"
                  alt="Arrow forward"
                  width={12}
                  height={12}
                  className="w-3 h-3 booking-arrow-animation"
                />
              }
              iconBackgroundColor="transparent"
              iconWrapperClassName="border border-white/40 booking-icon-wrapper transition-all duration-300 w-6 h-6"
            />
          </div>
        </div>
      </div>

      {/* Floating profile card */}
      <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[160px]">
        <div className="rounded-[12px] bg-white pb-5 shadow-[0_25px_60px_rgba(0,0,0,0.2)] overflow-hidden">
          <div className="h-[115px] w-full overflow-hidden">
            {review.profileImage ? (
              <Image
                src={review.profileImage}
                alt={review.name}
                width={160}
                height={115}
                className="h-full w-full object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-400 to-gray-500">
                <span className="text-white text-sm opacity-70">
                  Profile Image
                </span>
              </div>
            )}
          </div>
          <h4
            className="mt-4 text-center text-2xl text-[#1F1F1F]"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            {review.name}
          </h4>
          <div className="mt-2 flex justify-center">
            <span
              className={`${badgeClasses} text-xs font-semibold rounded-full px-4 py-1`}
            >
              {review.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
