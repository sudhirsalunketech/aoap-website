"use client";

import CTAButton from "@/components/ui/CTAButton";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function FoodSection() {
  const isMobile = useMobile();
  const router = useRouter();

  const foodImages = [
    { src: "/images/food-section-images/image-1.jpg", alt: "Salad Bar" },
    {
      src: "/images/food-section-images/image-2.png",
      alt: "Grilled Chicken and Potatoes",
    },
    {
      src: "/images/food-section-images/image-3.png",
      alt: "American Fast Food",
    },
    { src: "/images/food-section-images/image-4.png", alt: "Asian Dishes" },
    { src: "/images/food-section-images/image-5.png", alt: "Food Selection" },
  ];

  const duplicatedImages = [...foodImages, ...foodImages, ...foodImages];

  return (
    <section className="w-full bg-white py-16 px-0 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        {/* Header - centered */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Good Food, Good times!
          </h2>
          <p className="text-base md:text-sm text-gray-600 max-w-2xl leading-relaxed">
            Because every adventure deserves great food. From hearty breakfasts
            to <br className="hidden md:block" />
            Sunset Dinners, We&apos;ve Got You Covered.
          </p>
        </div>

        {/* Food Images Scrolling Container */}
        <div className="relative overflow-hidden mb-12">
          <div className="flex animate-scroll-fast">
            {duplicatedImages.map((image, index) => (
              <div
                key={index}
                className="relative flex-shrink-0 w-[300px] md:w-[420px] h-[220px] md:h-[300px] mx-2 md:mx-4 overflow-hidden rounded-lg"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 300px, 450px"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <CTAButton
            text="Go to Food & Dining"
            bgColor="#F5A039"
            textColor="#FFFFFF"
            iconSrc="/images/svg/car.svg"
            iconBackgroundColor="#FFFFFF"
            leftIconSrc={
              isMobile
                ? "/images/svg/book-your-section-image/arrow_forward.svg"
                : null
            }
            leftIconBackgroundColor="#FFFFFF"
            isMobile={isMobile}
            onClick={() => router.push("/en/foods-and-dining")}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-scroll-fast {
          animation: scroll 6s linear infinite;
        }
        /* Pause on hover for better UX */
        .animate-scroll-fast:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
