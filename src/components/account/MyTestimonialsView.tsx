"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import AddReviewModal from "./AddReviewModal";
import styles from "./styles/MyTestimonialsView.module.scss";
import CTAButton from "../ui/CTAButton";
import {
  createTestimonial,
  getTestimonials,
  updateTestimonial,
  deleteTestimonial,
  BookingTestimonial,
} from "@/lib/api/testimonials";
import { getGuestIdFromToken } from "@/lib/utils";
import { getMyBookings, Booking } from "@/lib/api/bookings";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import ConfirmationModal from "@/components/common/ConfirmationModal";

export default function MyTestimonialsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [testimonials, setTestimonials] = useState<BookingTestimonial[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingTestimonial, setEditingTestimonial] =
    useState<BookingTestimonial | null>(null);
  const [testimonialToDelete, setTestimonialToDelete] = useState<string | null>(
    null
  );

  const fetchData = async () => {
    try {
      const guestId = getGuestIdFromToken();
      if (!guestId) {
        setIsLoading(false);
        return;
      }

      const [testimonialsRes, bookingsRes] = await Promise.all([
        getTestimonials({ guestId }),
        getMyBookings(),
      ]);

      setTestimonials(testimonialsRes.data || []);

      // Handle the new API response structure: { active: [], past: [] }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const bookingData = (bookingsRes as any).data || bookingsRes;

      // Flatten both active and past bookings into a single array
      if (bookingData && (bookingData.active || bookingData.past)) {
        const allBookings = [
          ...(bookingData.active || []),
          ...(bookingData.past || []),
        ];
        setBookings(allBookings);
      } else if (Array.isArray(bookingData)) {
        setBookings(bookingData);
      } else if (bookingData && Array.isArray(bookingData.data)) {
        setBookings(bookingData.data);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Mock images for testing since backend upload isn't ready
  const MOCK_IMAGES = [
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80", // Camping
    "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=800&q=80", // Cabin
    "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80", // Campfire
    "https://images.unsplash.com/photo-1533653181827-0b4457636e74?w=800&q=80", // Offroad/Generic Outdoor
  ];

  const handleSubmit = async (formData: {
    rating: number;
    trip: string;
    reviewTitle: string;
    review: string;
    photos: File[];
  }) => {
    const guestId = getGuestIdFromToken();
    if (!guestId) return;

    try {
      // Simulate file upload by mapping selected files to mock URLs
      // In a real app, you would upload formData.photos to a server here
      const uploadedImageUrls =
        formData.photos.length > 0
          ? formData.photos.map(
              (_, index) => MOCK_IMAGES[index % MOCK_IMAGES.length]
            )
          : [];

      if (editingTestimonial) {
        // Update existing testimonial
        await updateTestimonial(editingTestimonial.testimonialId, {
          rating: formData.rating,
          reviewTitle: formData.reviewTitle,
          reviewText: formData.review,
          // Use existing images if no new ones, or replace with new ones
          // merging logic can be adjusted as needed
          imageUrls:
            uploadedImageUrls.length > 0 ? uploadedImageUrls : undefined,
        });
      } else {
        // Create new testimonial
        await createTestimonial({
          bookingId: formData.trip,
          guestId: guestId,
          rating: formData.rating,
          reviewTitle: formData.reviewTitle,
          reviewText: formData.review,
          imageUrls: uploadedImageUrls,
          isActive: true,
        });
      }

      // Refresh list and close modal
      await fetchData();
      setIsModalOpen(false);
      setEditingTestimonial(null);
    } catch (error) {
      console.error("Failed to save testimonial:", error);
      // Could add toast notification here
    }
  };

  const handleEdit = (testimonial: BookingTestimonial) => {
    setEditingTestimonial(testimonial);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (testimonialId: string) => {
    if (!testimonialId) return;
    setTestimonialToDelete(testimonialId);
  };

  const confirmDelete = async () => {
    if (!testimonialToDelete) return;

    try {
      await deleteTestimonial(testimonialToDelete);
      await fetchData();
      setTestimonialToDelete(null);
    } catch (error) {
      console.error("Failed to delete testimonial:", error);
      setTestimonialToDelete(null);
      // Could add toast notification here
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingTestimonial(null);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={`${styles.header} flex justify-between items-center`}>
        <h3 className={styles.title}>Testimonials List</h3>
        {testimonials.length > 0 && (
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
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
        </div>
      ) : testimonials.length === 0 ? (
        /* Empty State */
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
      ) : (
        /* Testimonials List */
        <div className="flex flex-col gap-4">
          {testimonials.map((testimonial) => {
            // Find the corresponding booking
            const booking = bookings.find(
              (b) => b.bookingId.toString() === testimonial.bookingId
            );

            // Format dates
            const checkInDate = booking ? new Date(booking.checkInDate) : null;
            const checkOutDate = booking
              ? new Date(booking.checkOutDate)
              : null;

            const formatDateShort = (date: Date | null) => {
              if (!date) return "";
              return date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              });
            };

            const getDuration = () => {
              if (!booking) return "";
              return `${booking.nights} Nights ${booking.days} Days`;
            };

            // Get property title from booking items (use first item if available)
            const propertyTitle =
              booking && booking.items && booking.items.length > 0
                ? booking.items[0].title
                : "Property";

            return (
              <div
                key={testimonial.testimonialId}
                className="bg-white rounded-lg border border-gray-200"
              >
                {/* Header with property title and date range */}
                <div className="px-6 py-4 border-b border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    {propertyTitle}
                  </h4>
                  <div className="flex flex-col items-start gap-0 text-[10px] text-gray-600">
                    {checkInDate && checkOutDate && (
                      <span>
                        {formatDateShort(checkInDate)} -{" "}
                        {formatDateShort(checkOutDate)}
                      </span>
                    )}
                    {booking && (
                      <span className="flex items-center gap-1">
                        <CalendarDaysIcon className="w-3 h-3 text-gray-600" />
                        {getDuration()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Review content */}
                <div className="px-6 py-4">
                  {/* Review Title */}
                  <h5 className="text-sm font-bold text-gray-900 mb-2">
                    {testimonial.reviewTitle}
                  </h5>

                  {/* Rating and Date with Action Buttons */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <span className="text-base font-bold text-gray-900">
                          {testimonial.rating}.0
                        </span>
                        <svg
                          className="w-5 h-5 text-yellow-400 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(testimonial.createdAt).toLocaleDateString(
                          "en-US",
                          { month: "short", day: "numeric", year: "numeric" }
                        )}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(testimonial)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                        title="Edit review"
                      >
                        <svg
                          className="w-3 h-3 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() =>
                          handleDeleteClick(testimonial.testimonialId)
                        }
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                        title="Delete review"
                      >
                        <svg
                          className="w-3 h-3 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs text-gray-700 mb-4 leading-relaxed">
                    {testimonial.reviewText}
                  </p>

                  {/* Photo Gallery */}
                  {testimonial.imageUrls &&
                    testimonial.imageUrls.length > 0 && (
                      <div className="flex gap-3 mt-4">
                        {testimonial.imageUrls.map((url, index) => (
                          <div
                            key={index}
                            className="relative w-50 h-32 rounded-lg overflow-hidden"
                          >
                            <Image
                              src={url}
                              alt={`Review photo ${index + 1}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Review Modal */}
      <AddReviewModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        bookings={bookings}
        editingTestimonial={editingTestimonial}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!testimonialToDelete}
        onClose={() => setTestimonialToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Review"
        message="Are you sure you want to delete this review? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        icon={
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#000"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" />
          </svg>
        }
      />
    </div>
  );
}
