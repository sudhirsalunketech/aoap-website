"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import type { UpdateRequest } from "../../types/account";
import Table, { type TableColumn } from "../common/Table";
import Pagination from "@/components/common/pagination";
import styles from "./styles/SendUpdateRequestView.module.scss";
import {
  getBookingRequests,
  createBookingRequest,
  type BookingRequest,
} from "@/lib/api/bookingRequests";
import { getErrorMessage } from "@/lib/utils";
import { COLORS } from "@/constants/colors";
import CTAButton from "../common/CTAButton";
// Helper function to extract guestId from JWT token
const getGuestIdFromToken = (): string => {
  const token = localStorage.getItem("token");
  if (!token) return "";

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub || "";
  } catch {
    return "";
  }
};

// Helper function to format date
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Helper function to map API status to display status
const mapStatus = (status: string): { label: string; className: string } => {
  const upperStatus = status.toUpperCase();
  switch (upperStatus) {
    case "SUBMITTED":
      return { label: "Submitted", className: "statusSubmitted" };
    case "IN_PROGRESS":
    case "INPROGRESS":
      return { label: "In Progress", className: "statusInProgress" };
    case "COMPLETED":
      return { label: "Completed", className: "statusCompleted" };
    case "CANCELLED":
    case "REJECTED":
      // Capitalize first letter, rest lowercase
      const formatted =
        status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
      return { label: formatted, className: "statusRejected" };
    default:
      return { label: status, className: "statusSubmitted" };
  }
};

const getStatusClass = (status: string) => {
  if (!status) return styles.statusSubmitted;
  const normalizedStatus = status.toUpperCase();

  if (normalizedStatus === "SUBMITTED") return styles.statusSubmitted;
  if (normalizedStatus === "IN PROGRESS" || normalizedStatus === "IN_PROGRESS")
    return styles.statusInProgress;
  if (normalizedStatus === "COMPLETED") return styles.statusCompleted;
  if (normalizedStatus === "REJECTED" || normalizedStatus === "CANCELLED")
    return styles.statusRejected;

  return styles.statusSubmitted;
};

const columns: TableColumn<UpdateRequest>[] = [
  { key: "srNo", label: "SR. NO." },
  { key: "bookingId", label: "BOOKING ID" },
  { key: "bookingDate", label: "BOOKING DATE" },
  { key: "requestedDate", label: "REQUESTED DATE" },
  { key: "subject", label: "SUBJECT" },
  { key: "message", label: "MESSAGE" },
  {
    key: "status",
    label: "ACTIONS",
    minWidth: "120px",
    render: (status: unknown) => (
      <div className={styles.statusBadgeContainer}>
        <span
          className={`${styles.statusBadge} ${getStatusClass(status as string)}`}
        >
          {status as string}
        </span>
      </div>
    ),
  },
];

type UpdateRequestWithId = UpdateRequest & {
  id: string;
  bookingDate?: string; // Store formatted booking dates
};

export default function SendUpdateRequestView() {
  const [requests, setRequests] = useState<UpdateRequestWithId[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(10);
  const [formData, setFormData] = useState({
    bookingId: "",
    subject: "",
    message: "",
  });

  // Fetch booking requests from API
  const fetchBookingRequests = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const guestId = getGuestIdFromToken();
      if (!guestId) {
        setError("Please log in to view booking requests.");
        setIsLoading(false);
        return;
      }

      // Fetch all booking requests with a large limit for client-side pagination
      const response = await getBookingRequests(guestId, 1, 100);
      console.log("Booking Requests API Response:", response);

      // Axios interceptor unwraps response.data, so response is the data object directly
      if (response && response.data) {
        const mappedRequests: UpdateRequestWithId[] = response.data.map(
          (request, index) => {
            // Format booking dates if available
            let bookingDate = "";
            if (request.booking) {
              const checkIn = formatDate(request.booking.checkInDate);
              const checkOut = formatDate(request.booking.checkOutDate);
              bookingDate = `${checkIn} - ${checkOut}`;
            }

            return {
              id: request.bookingRequestId,
              srNo: index + 1,
              bookingId: request.bookingId,
              bookingDate,
              requestedDate: formatDate(
                request.bookingRequestDate || request.createdAt
              ),
              subject: request.bookingRequestSubject,
              message: request.bookingRequestMessage,
              status: mapStatus(request.bookingRequestStatus).label,
              statusColor: "",
            };
          }
        );

        console.log("Mapped Requests:", mappedRequests);
        setRequests(mappedRequests);
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to load booking requests"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close dropdown when clicking outside
  const handleClickOutside = useCallback((event: MouseEvent) => {
    const dropdown = document.getElementById("booking-dropdown");
    const trigger = event.target as HTMLElement;
    if (
      dropdown &&
      !dropdown.contains(trigger) &&
      !trigger.closest("[data-dropdown-trigger]")
    ) {
      dropdown.classList.add("hidden");
    }
  }, []);

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [handleClickOutside]);

  // Extract unique booking IDs with their dates from requests for the dropdown
  const bookingOptions = useMemo(() => {
    const bookingMap = new Map<string, string>();
    requests.forEach((request) => {
      if (request.bookingId && !bookingMap.has(request.bookingId)) {
        bookingMap.set(request.bookingId, request.bookingDate || "");
      }
    });
    return Array.from(bookingMap.entries()).map(([id, date]) => ({
      id,
      date,
    }));
  }, [requests]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      setError(null);

      const payload = {
        bookingId: formData.bookingId,
        bookingRequestSubject: formData.subject,
        bookingRequestMessage: formData.message,
      };

      const response = await createBookingRequest(payload);

      console.log("Create Booking Request Response:", response);

      if (response.statusCode === 200 || response.statusCode === 201) {
        // Success - refresh the list and close modal
        setSuccessMessage(
          response.message || "Booking request created successfully"
        );
        await fetchBookingRequests();
        setIsModalOpen(false);
        setFormData({
          bookingId: "",
          subject: "",
          message: "",
        });
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        setError(response.message || "Failed to create booking request");
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to create booking request"));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Client-side pagination
  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
    return requests.slice(startIndex, endIndex).map((request, index) => ({
      ...request,
      srNo: startIndex + index + 1,
    }));
  }, [requests, currentPage, perPage]);

  if (isLoading && requests.length === 0) {
    return (
      <div className={styles.container}>
        <p>Loading booking requests...</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.container}>
        {successMessage && (
          <div className={styles.successMessage}>✓ {successMessage}</div>
        )}

        {error && <div className={styles.errorMessage}>Error: {error}</div>}

        {/* Header with Create Button */}
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Request Status</h3>
          <CTAButton
            text="Create New Request"
            bgColor={COLORS.brandOrange}
            textColor={COLORS.white}
            iconBackgroundColor={COLORS.white}
            isMobile={false}
            onClick={() => setIsModalOpen(true)}
            icon={
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke={COLORS.brandOrange}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            }
            className={`${styles.ctaButton} ${
              isLoading || isSubmitting ? styles.ctaButtonDisabled : ""
            }`}
          />
        </div>

        {/* Table */}
        <Table columns={columns} data={paginatedRequests} />

        {/* Pagination */}
        <Pagination
          page={currentPage}
          setPage={setCurrentPage}
          total={requests.length}
          perPage={perPage}
        />
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          className={`fixed inset-0 bg-black/50 flex justify-end animate-[fadeIn_0.3s_ease-out] ${styles.modalOverlay}`}
          onClick={() => setIsModalOpen(false)}
        >
          {/* Modal Content */}
          <div
            className="w-[30%] h-full bg-white flex flex-col shadow-xl animate-[slideInRight_0.3s_ease-out] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">
                Create New Request
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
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
              className="flex-1 flex flex-col p-4 space-y-4"
            >
              {/* Booking ID Dropdown */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Booking ID <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div
                    data-dropdown-trigger
                    onClick={() => {
                      const dropdown =
                        document.getElementById("booking-dropdown");
                      if (dropdown) {
                        dropdown.classList.toggle("hidden");
                      }
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent bg-white cursor-pointer flex justify-between items-center"
                  >
                    <span
                      className={
                        formData.bookingId ? "text-gray-900" : "text-gray-400"
                      }
                    >
                      {formData.bookingId
                        ? `#${formData.bookingId}${bookingOptions.find((b) => b.id === formData.bookingId)?.date ? ` (${bookingOptions.find((b) => b.id === formData.bookingId)?.date})` : ""}`
                        : "Select Booking ID"}
                    </span>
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

                  {/* Dropdown Options */}
                  <div
                    id="booking-dropdown"
                    className="hidden absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                  >
                    {bookingOptions.map((booking) => (
                      <div
                        key={booking.id}
                        onClick={() => {
                          setFormData({ ...formData, bookingId: booking.id });
                          document
                            .getElementById("booking-dropdown")
                            ?.classList.add("hidden");
                        }}
                        className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-medium">#{booking.id}</span>
                          {booking.date && (
                            <span className="text-xs text-gray-500">
                              ({booking.date})
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subject Input */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  required
                  placeholder="Enter the Subject for your Request"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                />
              </div>

              {/* Message Textarea */}
              <div className="flex-1 flex flex-col">
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  placeholder="Enter the Message for your Request"
                  rows={6}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <CTAButton
                  text="Submit Request"
                  bgColor={COLORS.brandOrange}
                  textColor={COLORS.white}
                  iconBackgroundColor={COLORS.white}
                  isMobile={false}
                  onClick={() => setIsModalOpen(true)}
                  icon={
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={COLORS.brandOrange}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 4v16m8-8H4" />
                    </svg>
                  }
                  className={`${styles.ctaButton} ${
                    isLoading || isSubmitting ? styles.ctaButtonDisabled : ""
                  }`}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
