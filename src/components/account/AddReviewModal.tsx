"use client";

import {
  useState,
  useEffect,
  useMemo,
  FormEvent,
  DragEvent,
  ChangeEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Booking } from "@/lib/api/bookings";
import {
  MAX_IMAGES,
  MAX_SIZE_MB,
  MAX_REVIEW_TITLE_LENGTH,
  MAX_REVIEW_DESCRIPTION_LENGTH,
  REVIEW_PHOTO_ACCEPT,
} from "@/constants/configKeys";
import { getErrorMessage } from "@/lib/utils";
import CTAButtonV2 from "@/components/common/CTAButtonV2";

const ALLOWED_REVIEW_PHOTO_MIMES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/pjpeg",
  "image/webp",
]);

function isAllowedReviewPhoto(file: File): boolean {
  const mime = file.type.trim().toLowerCase();
  const extOk = /\.(jpe?g|png)$/i.test(file.name);

  if (ALLOWED_REVIEW_PHOTO_MIMES.has(mime)) return true;
  if (!mime || mime === "application/octet-stream") {
    return extOk;
  }
  return false;
}

const REQUIRED_TRIP = "Please select a trip.";
const REQUIRED_TITLE = "Please enter a review title.";
const REQUIRED_REVIEW = "Please enter your review.";
const REQUIRED_RATING = "Please rate your trip experience.";

type FieldErrors = {
  trip: string;
  reviewTitle: string;
  review: string;
  rating: string;
};

const emptyFieldErrors = (): FieldErrors => ({
  trip: "",
  reviewTitle: "",
  review: "",
  rating: "",
});

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: {
    rating: number;
    trip: string;
    reviewTitle: string;
    review: string;
    photos: File[];
  }) => void | Promise<void>;
  bookings: Booking[];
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
}: AddReviewModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5, // Smiley face is selected by default
    trip: "",
    reviewTitle: "",
    review: "",
    photos: [] as File[],
  });
  const [imageError, setImageError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>(emptyFieldErrors);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSubmitError("");
      setFieldErrors(emptyFieldErrors());
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        rating: 5,
        trip: "",
        reviewTitle: "",
        review: "",
        photos: [],
      });
      setImageError("");
      setSubmitError("");
      setFieldErrors(emptyFieldErrors());
      setLoading(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!mounted) return;

    const originalOverflow = document.body.style.overflow;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, mounted]);

  const newPhotoPreviewUrls = useMemo(
    () => formData.photos.map((file) => URL.createObjectURL(file)),
    [formData.photos]
  );

  useEffect(() => {
    return () => {
      newPhotoPreviewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [newPhotoPreviewUrls]);

  const validateAndSetPhotos = (incomingFiles: File[]) => {
    setFormData((prev) => {
      const invalidType = incomingFiles.filter((f) => !isAllowedReviewPhoto(f));
      if (invalidType.length > 0) {
        const names = invalidType.map((f) => f.name).join(", ");
        setImageError(
          invalidType.length === 1
            ? `Only JPG, JPEG, PNG, or WebP images are allowed. "${names}" is not supported.`
            : `Only JPG, JPEG, PNG or WebP images are allowed. Not supported: ${names}`
        );
        return prev;
      }

      const combined = [...prev.photos, ...incomingFiles];
      const uniqueByFile = combined.filter(
        (file, index, arr) =>
          arr.findIndex(
            (candidate) =>
              candidate.name === file.name &&
              candidate.size === file.size &&
              candidate.lastModified === file.lastModified
          ) === index
      );

      if (uniqueByFile.length > MAX_IMAGES) {
        setImageError(`You can upload up to ${MAX_IMAGES} images only.`);
        return prev;
      }

      const oversizedFile = uniqueByFile.find(
        (file) => file.size > MAX_SIZE_MB * 1024 * 1024
      );
      if (oversizedFile) {
        setImageError(
          `${oversizedFile.name} is larger than ${MAX_SIZE_MB}MB. Please choose smaller images.`
        );
        return prev;
      }

      setImageError("");
      return { ...prev, photos: uniqueByFile };
    });
  };

  const removeNewPhoto = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = emptyFieldErrors();
    let hasError = false;

    const ratingOk =
      Number.isFinite(formData.rating) &&
      formData.rating >= 1 &&
      formData.rating <= 5;
    if (!ratingOk) {
      nextErrors.rating = REQUIRED_RATING;
      hasError = true;
    }

    if (!String(formData.trip ?? "").trim()) {
      nextErrors.trip = REQUIRED_TRIP;
      hasError = true;
    }

    const titleLen = formData.reviewTitle.trim().length;
    const reviewLen = formData.review.trim().length;
    if (titleLen === 0) {
      nextErrors.reviewTitle = REQUIRED_TITLE;
      hasError = true;
    } else if (titleLen > MAX_REVIEW_TITLE_LENGTH) {
      nextErrors.reviewTitle = `Title must be at most ${MAX_REVIEW_TITLE_LENGTH} characters.`;
      hasError = true;
    }

    if (reviewLen === 0) {
      nextErrors.review = REQUIRED_REVIEW;
      hasError = true;
    } else if (reviewLen > MAX_REVIEW_DESCRIPTION_LENGTH) {
      nextErrors.review = `Review must be at most ${MAX_REVIEW_DESCRIPTION_LENGTH} characters.`;
      hasError = true;
    }

    if (hasError) {
      setFieldErrors(nextErrors);
      setSubmitError("");
      return;
    }

    setFieldErrors(emptyFieldErrors());

    if (imageError) return;
    if (formData.photos.some((f) => !isAllowedReviewPhoto(f))) return;

    setSubmitError("");
    setLoading(true);
    try {
      await onSubmit({ ...formData });
    } catch (err) {
      setSubmitError(
        getErrorMessage(err, "Could not save your review. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      validateAndSetPhotos(Array.from(e.target.files));
      // Allow selecting the same file again in a follow-up pick.
      e.target.value = "";
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      validateAndSetPhotos(Array.from(e.dataTransfer.files));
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
          className="w-[98%] md:w-[48%] h-full bg-white flex flex-col shadow-xl animate-[slideInRight_0.3s_ease-out] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-5 py-3 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Add New Review</h2>
            <button
              type="button"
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
            noValidate
            className="flex-1 flex flex-col p-5 space-y-4"
          >
            {/* Rate your Trip Experience */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Rate your Trip Experience{" "}
                <span className="text-red-500">*</span>
              </label>
              <div
                className="flex items-center gap-2"
                role="group"
                aria-invalid={!!fieldErrors.rating}
                aria-describedby={
                  fieldErrors.rating ? "rating-error" : undefined
                }
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setFieldErrors((prev) => ({ ...prev, rating: "" }));
                      setFormData({ ...formData, rating: num });
                    }}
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
              {fieldErrors.rating ? (
                <p
                  id="rating-error"
                  className="mt-1 pl-[4px] text-[10px] text-red-600"
                  role="alert"
                >
                  {fieldErrors.rating}
                </p>
              ) : null}
            </div>

            {/* Select your trip */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Select your trip <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.trip}
                  onChange={(e) => {
                    setFieldErrors((prev) => ({ ...prev, trip: "" }));
                    setFormData({ ...formData, trip: e.target.value });
                  }}
                  aria-invalid={!!fieldErrors.trip}
                  aria-describedby={fieldErrors.trip ? "trip-error" : undefined}
                  className={`w-full px-2.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent appearance-none bg-white pr-8 text-[10px] ${
                    fieldErrors.trip
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300"
                  }`}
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
              {fieldErrors.trip ? (
                <p
                  id="trip-error"
                  className="mt-1 pl-[6px] text-[10px] text-red-600"
                  role="alert"
                >
                  {fieldErrors.trip}
                </p>
              ) : null}
            </div>

            {/* Title of your review */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Title of your review <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.reviewTitle}
                onChange={(e) => {
                  setSubmitError("");
                  setFieldErrors((prev) => ({ ...prev, reviewTitle: "" }));
                  setFormData({
                    ...formData,
                    reviewTitle: e.target.value.slice(
                      0,
                      MAX_REVIEW_TITLE_LENGTH
                    ),
                  });
                }}
                maxLength={MAX_REVIEW_TITLE_LENGTH}
                placeholder="Enter the Subject for your Request"
                aria-invalid={!!fieldErrors.reviewTitle}
                aria-describedby={
                  fieldErrors.reviewTitle ? "review-title-error" : undefined
                }
                className={`w-full px-2.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-xs placeholder:text-[12px] ${
                  fieldErrors.reviewTitle
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300"
                }`}
              />
              <div className="mt-1 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  {fieldErrors.reviewTitle ? (
                    <p
                      id="review-title-error"
                      className="pl-[6px] text-[10px] text-red-600"
                      role="alert"
                    >
                      {fieldErrors.reviewTitle}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-right text-[10px] text-gray-500">
                  {formData.reviewTitle.length}/{MAX_REVIEW_TITLE_LENGTH}{" "}
                  characters
                </p>
              </div>
            </div>

            {/* Your Review */}
            <div className="flex flex-col">
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Your Review <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.review}
                onChange={(e) => {
                  setSubmitError("");
                  setFieldErrors((prev) => ({ ...prev, review: "" }));
                  setFormData({
                    ...formData,
                    review: e.target.value.slice(
                      0,
                      MAX_REVIEW_DESCRIPTION_LENGTH
                    ),
                  });
                }}
                maxLength={MAX_REVIEW_DESCRIPTION_LENGTH}
                placeholder="How was your experience! We'd love to hear from you."
                rows={5}
                aria-invalid={!!fieldErrors.review}
                aria-describedby={
                  fieldErrors.review ? "review-body-error" : undefined
                }
                className={`w-full px-2.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none text-xs placeholder:text-[12px] ${
                  fieldErrors.review
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300"
                }`}
              />
              <div className="mt-1 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  {fieldErrors.review ? (
                    <p
                      id="review-body-error"
                      className="pl-[6px] text-[10px] text-red-600"
                      role="alert"
                    >
                      {fieldErrors.review}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-right text-[10px] text-gray-500">
                  {formData.review.length}/{MAX_REVIEW_DESCRIPTION_LENGTH}{" "}
                  characters
                </p>
              </div>
            </div>

            {/* Upload your Photos */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 mb-1.5">
                Upload your Photos
              </label>

              {formData.photos.length > 0 && (
                <div className="mb-3">
                  <p className="mb-2 text-[10px] font-semibold text-gray-600">
                    New images to upload
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {formData.photos.map((file, index) => (
                      <div
                        key={`${file.name}-${file.size}-${index}`}
                        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-100"
                      >
                        <img
                          src={newPhotoPreviewUrls[index]}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeNewPhoto(index)}
                          className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[10px] font-bold text-white hover:bg-black/80"
                          aria-label="Remove new image"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-3 text-center transition-colors hover:border-brand-orange"
              >
                <input
                  type="file"
                  id="photo-upload"
                  multiple
                  accept={REVIEW_PHOTO_ACCEPT}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="photo-upload"
                  className="flex cursor-pointer flex-col items-center gap-2"
                >
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full">
                    <Image
                      src="/icons/add-photo.svg"
                      alt="Add photo"
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain"
                    />
                  </div>
                  <p className="text-xs text-gray-600">
                    Drag and drop your files here or{" "}
                    <span className="cursor-pointer font-medium text-brand-orange underline">
                      choose file
                    </span>
                  </p>
                  {formData.photos.length > 0 && (
                    <p className="text-[10px] text-gray-500">
                      {formData.photos.length} image(s) selected
                    </p>
                  )}
                  <p className="text-[10px] text-gray-500">
                    JPG, JPEG, or PNG only — max {MAX_IMAGES} images,{" "}
                    {MAX_SIZE_MB}MB each
                  </p>
                  {imageError && (
                    <p className="pl-[6px] text-[10px] text-red-500">
                      {imageError}
                    </p>
                  )}
                </label>
              </div>
            </div>

            {submitError ? (
              <p
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700"
                role="alert"
              >
                {submitError}
              </p>
            ) : null}

            {/* Submit Button */}
            <div className="flex justify-center pt-2">
              <CTAButtonV2
                type="submit"
                text={loading ? "Submitting..." : "Submit"}
                variant="orange"
                iconSrc="/images/svg/arrow-forward.svg"
                iconClassName="h-4! w-4!"
                className="my-2 h-[20px] pl-6 pr-1 text-sm font-semibold"
                textClassName="text-sm font-semibold"
                iconWrapperClassName="h-7! w-7!"
                disabled={loading}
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
