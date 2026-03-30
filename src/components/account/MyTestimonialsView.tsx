"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import AddReviewModal from "./AddReviewModal";
import styles from "./styles/MyTestimonialsView.module.scss";
import CTAButton from "../ui/CTAButton";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import {
  createTestimonial,
  getTestimonials,
  deleteTestimonial,
  BookingTestimonial,
} from "@/lib/api/testimonials";
import { getFromLocalStorage, getGuestIdFromToken } from "@/lib/utils";
import { getMyBookings, Booking } from "@/lib/api/bookings";
import { GUEST_ID_KEY } from "@/lib/constants";
import { MAX_IMAGES } from "@/constants/configKeys";

export default function MyTestimonialsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [testimonials, setTestimonials] = useState<BookingTestimonial[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [testimonialToDelete, setTestimonialToDelete] = useState<string | null>(
    null
  );

  /**
   * Trip dropdown: last ~12 months by checkout (if parseable); hide trips that already have a review.
   */
  const bookingsForModal = useMemo(() => {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    oneYearAgo.setHours(0, 0, 0, 0);

    const checkoutOnOrAfterOneYearAgo = (b: Booking) => {
      const d = new Date(b.checkOutDate);
      if (Number.isNaN(d.getTime())) return true;
      return d >= oneYearAgo;
    };

    let list = bookings.filter((b) => checkoutOnOrAfterOneYearAgo(b));

    const reviewedBookingIds = new Set(
      testimonials.map((t) => String(t.bookingId ?? "").trim()).filter(Boolean)
    );
    list = list.filter(
      (b) => !reviewedBookingIds.has(String(b.bookingId ?? "").trim())
    );

    return list;
  }, [bookings, testimonials]);

  const normalizeImageUrls = (value: unknown): string[] => {
    if (Array.isArray(value)) {
      return value.filter((item): item is string => typeof item === "string");
    }
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) return [];
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item): item is string => typeof item === "string"
          );
        }
      } catch {
        // not JSON array, continue
      }
      // Support common non-JSON wrappers like: [url1,url2]
      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        const withoutBrackets = trimmed.slice(1, -1).trim();
        if (!withoutBrackets) return [];
        return withoutBrackets
          .split(",")
          .map((item) => item.trim().replace(/^"(.*)"$/, "$1"))
          .filter(Boolean);
      }
      return trimmed
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [];
  };

  const getSyntheticTestimonialId = (testimonial: {
    bookingId?: string;
    guestId?: string;
    createdAt?: string;
  }) => {
    const bookingId = testimonial.bookingId || "unknown-booking";
    const guestId = testimonial.guestId || "unknown-guest";
    const createdAt = testimonial.createdAt || "unknown-date";
    return `synthetic-${bookingId}-${guestId}-${createdAt}`;
  };

  const fetchData = async () => {
    try {
      const toStringValue = (value: unknown) =>
        value === null || value === undefined ? "" : String(value);
      const toNumberValue = (value: unknown, fallback = 0) => {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
      };
      const normalizeRawTestimonial = (
        item: unknown
      ): BookingTestimonial | null => {
        if (!item || typeof item !== "object") return null;
        const raw = item as Record<string, unknown>;

        const reviewText =
          toStringValue(raw.reviewText) || toStringValue(raw.review);
        if (!reviewText) return null;

        const bookingId =
          toStringValue(raw.bookingId) || toStringValue(raw.booking_id);
        const guestId =
          toStringValue(raw.guestId) || toStringValue(raw.guest_id);
        const createdAt =
          toStringValue(raw.createdAt) || toStringValue(raw.created_at);
        const updatedAt =
          toStringValue(raw.updatedAt) || toStringValue(raw.updated_at);

        const testimonialId =
          toStringValue(raw.testimonialId) ||
          toStringValue(raw.testimonial_id) ||
          toStringValue(raw.id) ||
          toStringValue(raw._id) ||
          getSyntheticTestimonialId({ bookingId, guestId, createdAt });

        return {
          testimonialId,
          bookingId,
          guestId,
          rating: toNumberValue(raw.rating, 0),
          reviewTitle:
            toStringValue(raw.reviewTitle) || toStringValue(raw.title),
          reviewText,
          imageUrls: normalizeImageUrls(raw.imageUrls),
          isActive:
            typeof raw.isActive === "boolean"
              ? raw.isActive
              : Boolean(raw.isActive ?? true),
          createdAt: createdAt || new Date().toISOString(),
          updatedAt: updatedAt || createdAt || new Date().toISOString(),
        };
      };

      const normalizeTestimonial = (
        testimonial: BookingTestimonial
      ): BookingTestimonial => ({
        ...testimonial,
        imageUrls: normalizeImageUrls(
          testimonial.imageUrls as unknown
        ) as BookingTestimonial["imageUrls"],
      });
      const extractTestimonials = (value: unknown): BookingTestimonial[] => {
        if (!value) return [];
        if (Array.isArray(value)) {
          return value
            .map((item) => normalizeRawTestimonial(item))
            .filter((item): item is BookingTestimonial => !!item);
        }

        if (typeof value === "object") {
          const obj = value as Record<string, unknown>;

          // Common API envelopes
          const directCandidates = [
            obj.data,
            obj.items,
            obj.results,
            obj.rows,
            obj.testimonials,
          ];

          for (const candidate of directCandidates) {
            const extracted = extractTestimonials(candidate);
            if (extracted.length > 0) return extracted;
          }

          // Deep search fallback for unexpected nested shapes
          for (const nested of Object.values(obj)) {
            const extracted = extractTestimonials(nested);
            if (extracted.length > 0) return extracted;
          }
        }

        return [];
      };

      const [bookingsResult, filteredTestimonialsResult] =
        await Promise.allSettled([
          getMyBookings(),
          // Do not filter by auth guestId here: testimonial.guestId can be booking_guest_id.
          getTestimonials({}),
        ]);

      let testimonialList: BookingTestimonial[] = [];
      if (filteredTestimonialsResult.status === "fulfilled") {
        testimonialList = extractTestimonials(filteredTestimonialsResult.value);
      } else {
        console.error(
          "Failed to fetch testimonials (filtered):",
          filteredTestimonialsResult.reason
        );
      }

      // Fallback retry for transient API response issues.
      if (testimonialList.length === 0) {
        try {
          const unfilteredTestimonials = await getTestimonials({});
          testimonialList = extractTestimonials(unfilteredTestimonials);
        } catch (fallbackError) {
          console.error("Failed to fetch testimonials (retry):", fallbackError);
        }
      }

      setTestimonials(testimonialList.map(normalizeTestimonial));

      if (bookingsResult.status === "fulfilled") {
        const bookingData = bookingsResult.value;
        if (bookingData && (bookingData.active || bookingData.past)) {
          setBookings([
            ...(bookingData.active || []),
            ...(bookingData.past || []),
          ]);
        } else {
          setBookings([]);
        }
      } else {
        // Keep testimonial cards visible even if bookings lookup fails.
        setBookings([]);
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

  const handleSubmit = async (formData: {
    rating: number;
    trip: string;
    reviewTitle: string;
    review: string;
    photos: File[];
  }) => {
    const rawGuestId =
      getFromLocalStorage<string>(GUEST_ID_KEY) || getGuestIdFromToken();
    if (!rawGuestId) {
      console.error("Cannot save testimonial: guestId not available");
      throw new Error("Guest id not available. Please sign in again.");
    }
    const guestId = String(rawGuestId);

    try {
      // Must match BookingTestimonialController FileFieldsInterceptor names (not "photos").
      const photoFieldCandidates = [
        "images",
        "imageFiles",
        "imageUrls",
        "photos",
        "files",
      ];

      const buildCreateFormData = (fileFieldName: string) => {
        const fd = new FormData();
        fd.append("bookingId", formData.trip);
        fd.append("guestId", guestId);
        fd.append("rating", String(formData.rating));
        fd.append("reviewTitle", formData.reviewTitle);
        fd.append("reviewText", formData.review);
        fd.append("isActive", "true");
        formData.photos.forEach((photo) => fd.append(fileFieldName, photo));
        return fd;
      };

      let created: Awaited<ReturnType<typeof createTestimonial>> | null = null;

      if (formData.photos.length > 0) {
        let lastError: unknown = null;
        for (const fieldName of photoFieldCandidates) {
          try {
            created = await createTestimonial(buildCreateFormData(fieldName));
            break;
          } catch (error) {
            lastError = error;
          }
        }
        if (!created && lastError) {
          throw lastError;
        }
      } else {
        created = await createTestimonial({
          bookingId: formData.trip,
          guestId,
          rating: formData.rating,
          reviewTitle: formData.reviewTitle,
          reviewText: formData.review,
          isActive: true,
        });
      }

      if (!created) throw new Error("Failed to create testimonial");

      const createdItem =
        (created as unknown as { data?: BookingTestimonial })?.data ??
        (created as unknown as BookingTestimonial);
      if (createdItem?.testimonialId) {
        setTestimonials((prev) => [
          {
            ...createdItem,
            imageUrls: normalizeImageUrls(createdItem.imageUrls),
          },
          ...prev.filter(
            (item) => item.testimonialId !== createdItem.testimonialId
          ),
        ]);
      }

      await fetchData();
      setIsModalOpen(false);
    } catch (error) {
      const apiError = error as {
        response?: { data?: unknown; status?: number };
        message?: string;
      };
      console.error("Failed to save testimonial:", {
        message: apiError?.message,
        status: apiError?.response?.status,
        response: apiError?.response?.data,
      });
      throw error;
    }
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
            className="h-[30px]"
            iconWrapperClassName="h-6! w-6!"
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
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-brand-orange"></div>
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
                      <div className="mt-4">
                        <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                          {testimonial.imageUrls
                            .slice(0, MAX_IMAGES)
                            .map((url, index) => (
                              <div
                                key={index}
                                className="relative h-24 w-40 flex-none overflow-hidden rounded-lg border border-gray-200 bg-gray-100"
                              >
                                {/* Use native img so API-hosted images render even when not in next/image remotePatterns */}
                                <img
                                  src={url}
                                  alt={`Review photo ${index + 1}`}
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                />
                              </div>
                            ))}
                        </div>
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
        bookings={bookingsForModal}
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
