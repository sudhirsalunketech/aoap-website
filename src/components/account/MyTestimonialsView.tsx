"use client";

import { useState } from "react";
import styles from "./styles/MyTestimonialsView.module.scss";
import AddReviewModal from "./AddReviewModal";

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
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Sky Background */}
            <rect width="200" height="120" fill="#F5EBDD" />

            {/* Clouds */}
            <ellipse
              cx="50"
              cy="40"
              rx="25"
              ry="15"
              fill="#FFFFFF"
              opacity="0.8"
            />
            <ellipse
              cx="150"
              cy="50"
              rx="30"
              ry="18"
              fill="#FFFFFF"
              opacity="0.8"
            />

            {/* Mountains Background */}
            <polygon
              points="0,120 60,80 120,100 200,120 200,200 0,200"
              fill="#4A90E2"
              opacity="0.3"
            />
            <polygon
              points="40,120 100,60 160,90 200,120 200,200 40,200"
              fill="#5BA3F5"
              opacity="0.4"
            />

            {/* Foreground Mountain */}
            <polygon
              points="80,120 140,40 200,120 200,200 80,200"
              fill="#8B4513"
            />
            <polygon
              points="100,120 140,60 180,100 200,120 200,200 100,200"
              fill="#A0522D"
            />

            {/* Hiker - Backpack */}
            <rect x="95" y="100" width="20" height="30" rx="2" fill="#228B22" />

            {/* Hiker - Body */}
            <ellipse cx="105" cy="115" rx="8" ry="12" fill="#D2B48C" />

            {/* Hiker - Head */}
            <circle cx="105" cy="95" r="8" fill="#F4A460" />

            {/* Hiker - Cap */}
            <ellipse cx="105" cy="92" rx="10" ry="6" fill="#228B22" />

            {/* Hiker - Legs */}
            <rect x="100" y="125" width="6" height="20" rx="2" fill="#2F4F2F" />
            <rect x="108" y="125" width="6" height="20" rx="2" fill="#2F4F2F" />
          </svg>
        </div>

        {/* Message */}
        <p className={styles.message}>You have not reviewed any trip yet!</p>

        {/* Add New Review Button */}
        <button
          className={styles.addButton}
          onClick={() => setIsModalOpen(true)}
        >
          Add New Review
          <svg
            className={styles.addButtonIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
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
