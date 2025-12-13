"use client";

import { useState, FormEvent, DragEvent, ChangeEvent } from "react";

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
}

export default function AddReviewModal({
  isOpen,
  onClose,
  onSubmit,
}: AddReviewModalProps) {
  const [formData, setFormData] = useState({
    rating: 5, // Smiley face is selected by default
    trip: "",
    reviewTitle: "",
    review: "",
    photos: [] as File[],
  });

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

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[1000] flex justify-end animate-[fadeIn_0.3s_ease-out]"
        onClick={onClose}
      >
        {/* Modal Content */}
        <div
          className="w-[30%] h-full bg-white flex flex-col shadow-xl animate-[slideInRight_0.3s_ease-out] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Add New Review</h2>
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
            className="flex-1 flex flex-col p-6 space-y-6"
          >
            {/* Rate your Trip Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Rate your Trip Experience{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: num })}
                    className={`w-12 h-12 rounded-lg font-semibold transition-all ${
                      formData.rating === num
                        ? "bg-brand-orange text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: 5 })}
                  className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                    formData.rating === 5
                      ? "bg-green-500"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  <svg
                    className={`w-7 h-7 ${formData.rating === 5 ? "text-white" : "text-gray-600"}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="10" fill="currentColor" />
                    <circle cx="8" cy="10" r="1.5" fill="white" />
                    <circle cx="16" cy="10" r="1.5" fill="white" />
                    <path
                      d="M8 14c0 2.5 1.79 4.5 4 4.5s4-2 4-4.5"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Select your trip */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select your trip <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.trip}
                  onChange={(e) =>
                    setFormData({ ...formData, trip: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent appearance-none bg-white pr-10"
                >
                  <option value="">Select your trip</option>
                  <option value="trip1">
                    Fri, Nov 7 - Tue, Nov 10 | Trackside Bunk House, Blue Duplex
                    D Cabin - D3, Polaris RZR 4-Seater
                  </option>
                  <option value="trip2">Another Trip Option</option>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
              />
            </div>

            {/* Your Review */}
            <div className="flex-1 flex flex-col">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Review <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.review}
                onChange={(e) =>
                  setFormData({ ...formData, review: e.target.value })
                }
                required
                placeholder="How was your experience! We'd love to hear from you."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
              />
            </div>

            {/* Upload your Photos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload your Photos
              </label>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-brand-orange transition-colors cursor-pointer"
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
                  className="cursor-pointer flex flex-col items-center gap-3"
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center relative">
                    <svg
                      className="w-6 h-6 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {/* Plus icon overlay */}
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Drag and drop your files here or{" "}
                    <span className="text-brand-orange font-medium underline cursor-pointer">
                      choose file
                    </span>
                  </p>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-4">
              <button
                type="submit"
                className="bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                Submit Review
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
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
    </>
  );
}
