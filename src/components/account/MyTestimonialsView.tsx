"use client";

import { useState } from "react";
import Image from "next/image";
import AddReviewModal from "./AddReviewModal";
import styles from "./styles/MyTestimonialsView.module.scss";
import CTAButton from "../ui/CTAButton";

export default function MyTestimonialsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (formData: {
    rating: number;
    trip: string;
    reviewTitle: string;
    review: string;
    photos: File[];
  }) => {
    // Handle form submission here
    console.log("Form submitted:", formData);
    setIsModalOpen(false);
  };
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h3 className={styles.title}>Testimonials List</h3>
      </div>

      {/* Empty State */}
      <div className={styles.emptyState}>
        {/* Illustration - Hiker on Mountain */}
        <div className={styles.illustration}>
          <Image
            src="/icons/testimonial-add-image.svg"
            alt="No testimonials illustration"
            width={256}
            height={256}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Message */}
        <p className={styles.message}>You have not reviewed any trip yet!</p>

        {/* Add New Review Button */}
        <CTAButton
          text="Add New Review"
          bgColor="var(--brand-orange)"
          textColor="white"
          iconBackgroundColor="white"
          isMobile={false}
          onClick={() => setIsModalOpen(true)}
          icon={
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--brand-orange)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4v16m8-8H4" />
            </svg>
          }
        />
      </div>

      {/* Add Review Modal */}
      <AddReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
