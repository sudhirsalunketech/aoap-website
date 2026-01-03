"use client";

import { useState, useEffect, FormEvent, DragEvent, ChangeEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Booking } from "@/lib/api/bookings";
import { BookingTestimonial } from "@/lib/api/testimonials";
import { formatDate } from "@/lib/utils";
import CTAButton from "../ui/CTAButton";

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: {
    rating: number;
    trip: string;
    reviewTitle: string;
    review: string;
    photos: File[];
  }) => void;
  bookings: Booking[];
  editingTestimonial?: BookingTestimonial | null;
}

const getRatingButtonStyles = (num: number, selectedRating: number) => {
  const isSelected = selectedRating === num;
  const isPreceding = num < selectedRating;

  // Selected State
  if (isSelected) {
    let bg = "";
    if (num === 1) bg = "var(--rating-1)";
    else if (num === 3) bg = "var(--rating-pre-3-border)";
    else if (num === 4) bg = "var(--rating-pre-4-border)";
    else if (num === 5) bg = "var(--rating-5)";

    return {
      backgroundColor: bg,
      borderColor: "transparent",
    };
  }

  // Preceding State check based on what is currently selected
  if (isPreceding) {
    if (selectedRating === 2) {
      return {
        backgroundColor: "var(--rating-pre-2-bg)",
        borderColor: "var(--rating-pre-2-border)",
      };
    }
    if (selectedRating === 3) {
      return {
        backgroundColor: "var(--rating-pre-3-bg)",
        borderColor: "var(--rating-pre-3-border)",
      };
    }
    if (selectedRating === 4) {
      return {
        backgroundColor: "var(--rating-pre-4-bg)",
        borderColor: "var(--rating-pre-4-border)",
      };
    }
    if (selectedRating === 5) {
      return {
        backgroundColor: "var(--rating-pre-5-bg)",
        borderColor: "var(--rating-pre-5-border)",
      };
    }
  }

  // Default / Unselected State
  return {
    backgroundColor: "var(--rating-unselected)",
    borderColor: "transparent",
  };
};

export default function AddReviewModal({
  isOpen,
  onClose,
  onSubmit,
  bookings,
  editingTestimonial,
}: AddReviewModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5, // Smiley face is selected by default
    trip: "",
    reviewTitle: "",
    review: "",
    photos: [] as File[],
  });

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Pre-fill form when editing
  useEffect(() => {
    if (editingTestimonial) {
      setFormData({
        rating: editingTestimonial.rating,
        trip: editingTestimonial.bookingId,
        reviewTitle: editingTestimonial.reviewTitle,
        review: editingTestimonial.reviewText,
        photos: [],
      });
    } else if (!isOpen) {
      // Reset form when modal closes
      setFormData({
        rating: 5,
        trip: "",
        reviewTitle: "",
        review: "",
        photos: [],
      });
    }
  }, [editingTestimonial, isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form after submission
    setFormData({
      rating: 5,
      trip: "",
      reviewTitle: "",
      review: "",
      photos: [],
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({
        ...formData,
        photos: Array.from(e.target.files),
      });
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      setFormData({
        ...formData,
        photos: Array.from(e.dataTransfer.files),
      });
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  if (!isOpen || !mounted) return null;

  return createPortal(
    <>
      {/* Modal Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[99999] flex justify-end animate-[fadeIn_0.3s_ease-out]"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div
          className="w-[48%] h-full bg-white flex flex-col shadow-xl animate-[slideInRight_0.3s_ease-out] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-5 py-3 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">
              {editingTestimonial ? "Edit Review" : "Add New Review"}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 flex flex-col p-5 space-y-4"
          >
            {/* Rate your Trip Experience */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Rate your Trip Experience{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: num })}
                    className={`w-8 h-8 rounded-lg font-semibold transition-all flex items-center justify-center border text-xs ${
                      formData.rating === num
                        ? num === 1
                          ? "text-white border-transparent"
                          : "bg-brand-orange text-white border-transparent"
                        : "text-gray-700 hover:opacity-80"
                    }`}
                    style={getRatingButtonStyles(num, formData.rating)}
                  >
                    {formData.rating === num ? (
                      <Image
                        src={`/icons/smile-${num}.svg`}
                        alt={`Rating ${num}`}
                        width={20}
                        height={20}
                        className="w-5 h-5 object-contain"
                      />
                    ) : (
                      num
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Select your trip */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Select your trip <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.trip}
                  onChange={(e) =>
                    setFormData({ ...formData, trip: e.target.value })
                  }
                  required
                  disabled={!!editingTestimonial}
                  className="w-full px-2.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent appearance-none bg-white pr-8 text-[10px] disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">Select your trip</option>
                  {bookings.map((booking) => {
                    const checkIn = new Date(
                      booking.checkInDate
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                    const checkOut = new Date(
                      booking.checkOutDate
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });

                    return (
                      <option key={booking.bookingId} value={booking.bookingId}>
                        {checkIn} - {checkOut} | {booking.status} | Booking #
                        {booking.bookingId}
                      </option>
                    );
                  })}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Title of your review */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Title of your review <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.reviewTitle}
                onChange={(e) =>
                  setFormData({ ...formData, reviewTitle: e.target.value })
                }
                required
                placeholder="Enter the Subject for your Request"
                className="w-full px-2.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-xs placeholder:text-[12px]"
              />
            </div>

            {/* Your Review */}
            <div className="flex flex-col">
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Your Review <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.review}
                onChange={(e) =>
                  setFormData({ ...formData, review: e.target.value })
                }
                required
                placeholder="How was your experience! We'd love to hear from you."
                rows={5}
                className="w-full px-2.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none text-xs placeholder:text-[12px]"
              />
            </div>

            {/* Upload your Photos */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Upload your Photos
              </label>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-gray-300 rounded-lg p-3 text-center hover:border-brand-orange transition-colors cursor-pointer"
              >
                <input
                  type="file"
                  id="photo-upload"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="photo-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center relative">
                    <Image
                      src="/icons/add-photo.svg"
                      alt="Add photo"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <p className="text-xs text-gray-600">
                    Drag and drop your files here or{" "}
                    <span className="text-brand-orange font-medium underline cursor-pointer">
                      choose file
                    </span>
                  </p>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-2">
              <CTAButton
                text="Submit Review"
                bgColor="var(--brand-orange)"
                textColor="white"
                isMobile={false}
                type="submit"
                icon={
                  <Image
                    src="/images/svg/book-your-section-image/arrow_forward.svg"
                    alt="Arrow forward"
                    width={50}
                    height={12}
                    className="w-3 h-3 booking-arrow-animation"
                  />
                }
                iconBackgroundColor="transparent"
                iconWrapperClassName="border border-white/40 booking-icon-wrapper transition-all duration-300 w-6 h-6"
                className="my-2"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Add Tailwind animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>,
    document.body
  );
}
