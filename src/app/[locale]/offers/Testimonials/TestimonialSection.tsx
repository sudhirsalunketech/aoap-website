import ActivityCard from "@/components/amenities/ActivityCard";
import React from "react";
import ReviewBadge from "./RatingBage";
import styles from "./TestimonialSection.module.scss";
import { ACTIVITY_CARDS_DATA, REVIEW_CARDS_DATA } from "./data";
import ReviewCard from "./ratingCard";

const TestimonialSection = () => {
  return (
    <section className={`${styles.grungeContainer} !mt-10 pb-16 md:pb-30`}>
      <div
        className={`${styles.sectionContent} flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 !justify-center !items-center`}
      >
        <div className="my-6 md:my-8 text-white text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl leading-snug">
            It&apos;s Like a Video Game—
            <span className={styles.orange}>But the 80lb Prize is Real.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-center text-base md:text-lg py-3 md:py-4">
            An Interactive Chase You&apos;ll Never Forget. Track prehistoric
            giants on our high-def screens and feel the rush when they hit.
          </p>
          <p className="max-w-3xl mx-auto text-center text-xs py-3 md:py-4">
            Forget everything you know about &quot;patiently&quot; waiting for a
            bite. At AOAP, we&apos;ve turned the water into a high-stakes arena.
            We use the latest Live-Scope technology so you can actually see the
            fish swimming under the boat in real-time.
          </p>
        </div>

        {/* Activity Cards — 3 per row on desktop, 2 on tablet, 1 on mobile */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {ACTIVITY_CARDS_DATA.map((card) => (
            <div
              key={card.id}
              className="flex flex-col rounded-2xl overflow-hidden w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <ActivityCard
                image={card.image}
                title={card.title}
                description={card.description}
                hideSubtitleAndCTA={true}
              />
            </div>
          ))}
        </div>

        {/* ─── Reviews Section ─── */}
        <div className="w-full mt-10 md:mt-16 mb-6 md:mb-8">
          <div className="mb-6 md:mb-8 flex flex-col items-center gap-4 md:flex-row md:justify-between md:items-center">
            <div className="text-center md:text-left">
              <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold">
                Don&apos;t Just Take Our Word for It.
              </h2>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
                <span className={styles.orange}>
                  Hear from Our Adventurers.
                </span>
              </h2>
            </div>
            <div className="shrink-0">
              <ReviewBadge />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-24 sm:gap-6 pt-6 sm:pt-8 mt-20 md:mt-30 items-stretch">
            {REVIEW_CARDS_DATA.map((review) => (
              <div
                key={review.id}
                className="flex w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] mt-10"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
