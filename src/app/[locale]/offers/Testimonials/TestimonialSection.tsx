import ActivityCard from "@/components/amenities/ActivityCard";
import React from "react";
import ReviewBadge from "./RatingBage";
import styles from "./TestimonialSection.module.scss";
import { ACTIVITY_CARDS_DATA, REVIEW_CARDS_DATA } from "./data";
import ReviewCard from "./ratingCard";

const TestimonialSection = () => {
  return (
    <section className={`${styles.grungeContainer} !mt-10 pb-30`}>
      <div
        className={`${styles.sectionContent} flex flex-col max-w-7xl mx-auto !justify-center !items-center`}
      >
        <div className="my-8 text-white">
          <h1 className="text-4xl">
            It&apos;s Like a Video Game—
            <span className={styles.orange}>But the 80lb Prize is Real.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-center text-lg py-4 ">
            An Interactive Chase You&apos;ll Never Forget. Track prehistoric
            giants on <br /> &emsp; &emsp; our high-def screens and feel the
            rush when they hit.
          </p>
          <p className="max-w-3xl mx-auto text-center text-xs py-4 ">
            Forget everything you know about &quot;patiently&quot; waiting for a
            bite. At AOAP, we&apos;ve turned the water into a high-stakes arena.
            We use the latest Live-Scope technology so you can actually see the
            fish swimming under the boat in real-time.
          </p>
        </div>
        {/* Activity Cards — 3 per row, last row centered */}
        <div className="flex flex-wrap justify-center gap-6">
          {ACTIVITY_CARDS_DATA.map((card) => (
            <div
              key={card.id}
              className="flex flex-col rounded-2xl overflow-hidden bg-white w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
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
        <div className="w-full mt-16 mb-8">
          <div className="mb-8 flex justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl text-white font-semibold">
                Don&apos;t Just Take Our Word for It.
              </h2>
              <h2 className="text-2xl md:text-3xl font-semibold">
                <span className={styles.orange}>
                  Hear from Our Adventurers.
                </span>
              </h2>
            </div>
            <div>
              <ReviewBadge />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-8 mt-20 items-stretch">
            {REVIEW_CARDS_DATA.map((review) => (
              <div
                key={review.id}
                className="flex w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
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
