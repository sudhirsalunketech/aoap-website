"use client";

import CTAButton from "@/components/ui/CTAButton";
import Image from "next/image";
import ReadMoreLink from "../news-listing/ReadMoreLink";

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
    profileImage: "/images/testimonial.png",
  },
  {
    id: "2",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "3",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "4",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "5",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "6",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "/images/testimonial.png",
  },
];

export default function ReviewsSection() {
  const left = reviews.slice(0, 3);
  const right = reviews.slice(3, 6);

  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 items-center">
          <div className="flex flex-col items-start gap-10 lg:gap-30">
            {left.map((r, index) => (
              <ReviewCard
                key={r.id}
                review={r}
                align={index === 2 ? "center-left" : "left"}
              />
            ))}
          </div>

          <div className="flex flex-col items-center text-center px-0 lg:px-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2E2E2E] mb-4 leading-tight">
              Real Stories.
              <br />
              Happy Adventures!
            </h2>
            <p className="max-w-[380px] text-sm sm:text-base text-gray-500 leading-relaxed">
              Every adventure tells a story — and our guests tell the best ones.
            </p>
          </div>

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
  const cardBg =
    "bg-brand-black hover:bg-accent-2 transition-colors duration-300";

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
          <ReadMoreLink
            label="READ FULL STORY"
            labelClassName="text-[var(--brand-orange)] no-underline"
          />
        </div>
      </div>

      {/* Floating profile card */}
      <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[160px] pointer-events-none">
        <div className="rounded-md bg-white p-2 flex flex-col gap-2 shadow-[0_25px_60px_rgba(0,0,0,0.2)] overflow-hidden">
          <Image
            src={review.profileImage}
            alt={review.name}
            width={160}
            height={115}
            className="h-full w-full object-cover rounded-md"
            unoptimized
          />
          <h4
            className="pb-2 text-center text-2xl text-[#1F1F1F]"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            {review.name}
          </h4>
          <div className="absolute left-1/3 bottom-[-10px] -translate-x-1/4">
            <span className="bg-[#F7A840] text-white text-xs font-semibold rounded-full px-4 py-1">
              {review.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
