"use client";

import {
  createGuestContact,
  deleteGuestContact,
  updateGuestContact,
  getGuestContacts,
} from "@/lib/api/guestsContactManagement";
import {
  getErrorMessage,
  convertToISODate,
  convertFromISODate,
} from "@/lib/utils";
import { useEffect, useState, useMemo, useCallback } from "react";
import type { Guest } from "../../types/account";
import type { ApiError } from "@/types/error";
import Table, { type TableColumn } from "../common/Table";
import CTAButton from "../common/CTAButton";
import AddGuestModal from "./AddGuestModal";
import Pagination from "@/components/common/pagination";
import ConfirmationModal from "../common/ConfirmationModal";
import styles from "./styles/SavedGuestsView.module.scss";
import { COLORS } from "@/constants/colors";

// Extended Guest type with ID for API operations
type GuestWithId = Guest & {
  id: string;
};

const calculateAge = (dateOfBirth: string): number => {
  if (!dateOfBirth) return 0;
  const dob = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
};

const formatPhoneNumber = (phoneCode: string, phoneNumber: string): string => {
  if (!phoneNumber || phoneNumber === "NA") return "NA";
  return `${phoneCode} ${phoneNumber}`;
};

// Helper function to extract guestId from JWT token
const getGuestIdFromToken = (): string => {
  const token = localStorage.getItem("token");
  if (!token) return "2";

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub || "2";
  } catch {
    return "2";
  }
};

// Helper function to check if token exists
const hasValidToken = (): boolean => {
  return typeof window !== "undefined" && !!localStorage.getItem("token");
};

// Helper function to handle authentication errors
const handleAuthError = (err: unknown, fallbackMessage: string): string => {
  const error = err as ApiError;
  if (error.response?.status === 401) {
    return "Unauthorized. Please ensure you are logged in and have a valid authentication token.";
  }
  return getErrorMessage(err, fallbackMessage);
};

export default function SavedGuestsView() {
  const [guests, setGuests] = useState<GuestWithId[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<GuestWithId | null>(null);
  const [deleteGuest, setDeleteGuest] = useState<GuestWithId | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(10);

  // Function to fetch guests data from API
  const fetchGuestsData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch all guest contacts with a large limit to get all records for client-side pagination
      // The API returns paginated data, so we request a large limit to get all guests at once
      const response = await getGuestContacts(undefined, 1, 1000);

      if (response.statusCode === 200 && response.data) {
        const mappedGuests: GuestWithId[] = response.data.map(
          (contact, index) => ({
            id: contact.guestContactId,
            srNo: index + 1,
            fullName:
              contact.displayName || `${contact.firstName} ${contact.lastName}`,
            age: contact.dob ? calculateAge(contact.dob) : 0,
            phoneNumber: contact.mobile || "NA",
            emailId: contact.email || "NA",
            dob: contact.dob, // Store the actual date of birth
          })
        );

        setGuests(mappedGuests);
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to load guests data"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Extract token from URL query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");

    if (tokenFromUrl) {
      // Store token in localStorage
      localStorage.setItem("token", tokenFromUrl);

      // Optional: Remove token from URL for security
      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    }

    fetchGuestsData();
  }, []);

  const handleCreateGuest = async (formData: {
    firstName: string;
    lastName: string;
    phoneCode: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  }) => {
    try {
      setIsSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      const mobile = formatPhoneNumber(
        formData.phoneCode,
        formData.phoneNumber
      );

      const guestOwnerId = getGuestIdFromToken();
      const isoDate = convertToISODate(formData.dateOfBirth);

      if (!isoDate) {
        setError("Invalid date format. Please use MM/DD/YYYY format.");
        setIsSubmitting(false);
        return;
      }

      const payload = {
        guestOwnerId,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.emailAddress,
        mobile: mobile === "NA" ? "" : mobile,
        dob: isoDate,
        displayName: `${formData.firstName} ${formData.lastName}`,
      };

      try {
        const response = await createGuestContact(payload);

        if (response.statusCode === 200 && response.data) {
          const newGuest: GuestWithId = {
            id: response.data.guestContactId,
            srNo: guests.length + 1,
            fullName: response.data.displayName,
            age: calculateAge(response.data.dob),
            phoneNumber: response.data.mobile,
            emailId: response.data.email,
          };

          setGuests([...guests, newGuest]);
          setIsModalOpen(false);
          setEditingGuest(null);
          setSuccessMessage("Guest created successfully!");
          setTimeout(() => setSuccessMessage(null), 3000);
        } else {
          setError(response.message || "Failed to create guest");
        }
      } catch (apiError) {
        const newGuest: GuestWithId = {
          id: Date.now().toString(),
          srNo: guests.length + 1,
          fullName: `${formData.firstName} ${formData.lastName}`,
          age: calculateAge(formData.dateOfBirth),
          phoneNumber: mobile,
          emailId: formData.emailAddress,
        };

        setGuests([...guests, newGuest]);
        setIsModalOpen(false);
        setEditingGuest(null);
      }
    } catch (err: unknown) {
      setError(handleAuthError(err, "Failed to create guest"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateGuest = async (
    guestId: string,
    formData: {
      firstName: string;
      lastName: string;
      phoneCode: string;
      phoneNumber: string;
      dateOfBirth: string;
      emailAddress: string;
    }
  ) => {
    try {
      setIsSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      if (!hasValidToken()) {
        setError("Please log in to update a guest.");
        setIsSubmitting(false);
        return;
      }

      const mobile = formatPhoneNumber(
        formData.phoneCode,
        formData.phoneNumber
      );
      const isoDate = convertToISODate(formData.dateOfBirth);

      if (!isoDate) {
        setError("Invalid date format. Please use MM/DD/YYYY format.");
        setIsSubmitting(false);
        return;
      }

      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.emailAddress,
        mobile: mobile === "NA" ? "" : mobile,
        dob: isoDate,
        displayName: `${formData.firstName} ${formData.lastName}`,
        isActive: true,
      };

      console.log("Update Guest Payload:", payload);

      const response = await updateGuestContact(guestId, payload);

      if (response.statusCode === 200) {
        setGuests((prevGuests) =>
          prevGuests.map((guest) =>
            guest.id === guestId
              ? {
                  ...guest,
                  fullName: `${formData.firstName} ${formData.lastName}`,
                  age: calculateAge(formData.dateOfBirth),
                  phoneNumber: mobile,
                  emailId: formData.emailAddress,
                }
              : guest
          )
        );
        setIsModalOpen(false);
        setEditingGuest(null);
        setSuccessMessage("Guest updated successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        setError(response.message || "Failed to update guest");
      }
    } catch (err: unknown) {
      setError(handleAuthError(err, "Failed to update guest"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = useCallback((guest: GuestWithId) => {
    setDeleteGuest(guest);
    setIsDeleteModalOpen(true);
  }, []);

  const handleConfirmDelete = async () => {
    if (!deleteGuest) return;

    try {
      setIsLoading(true);
      setError(null);
      setSuccessMessage(null);

      if (!hasValidToken()) {
        setError("Please log in to delete a guest.");
        setIsLoading(false);
        setIsDeleteModalOpen(false);
        return;
      }

      const response = await deleteGuestContact(deleteGuest.id);

      if (response.statusCode === 200) {
        setGuests((prevGuests) =>
          prevGuests
            .filter((g) => g.id !== deleteGuest.id)
            .map((g, index) => ({ ...g, srNo: index + 1 }))
        );
        setIsDeleteModalOpen(false);
        setDeleteGuest(null);
        setSuccessMessage("Guest deleted successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        setError(response.message || "Failed to delete guest");
      }
    } catch (err: unknown) {
      setError(handleAuthError(err, "Failed to delete guest"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = useCallback((guest: GuestWithId) => {
    setEditingGuest(guest);
    setIsModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setEditingGuest(null);
    setError(null);
  }, []);

  const handleModalSubmit = (formData: {
    firstName: string;
    lastName: string;
    phoneCode: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  }) => {
    if (editingGuest) {
      handleUpdateGuest(editingGuest.id, formData);
    } else {
      handleCreateGuest(formData);
    }
  };

  const columns: TableColumn<GuestWithId>[] = useMemo(
    () => [
      { key: "srNo", label: "SR. NO." },
      { key: "fullName", label: "FULL NAME" },
      { key: "age", label: "AGE" },
      { key: "phoneNumber", label: "PHONE NUMBER" },
      { key: "emailId", label: "EMAIL ID" },
      {
        key: "actions",
        label: "ACTIONS",
        render: (_value: unknown, row: GuestWithId) => (
          <div className={styles.actionsContainer}>
            <button
              className={styles.actionButton}
              onClick={() => handleEdit(row)}
              disabled={isLoading || isSubmitting}
            >
              <svg
                className={styles.actionButtonIcon}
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
              className={styles.actionButton}
              onClick={() => handleDeleteClick(row)}
              disabled={isLoading || isSubmitting}
            >
              <svg
                className={styles.actionButtonIcon}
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
        ),
      },
    ],
    [isLoading, isSubmitting, handleEdit, handleDeleteClick, styles]
  );

  // Client-side pagination: slice guests array for current page
  const paginatedGuests = useMemo(() => {
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
    return guests.slice(startIndex, endIndex).map((guest, index) => ({
      ...guest,
      srNo: startIndex + index + 1, // Recalculate serial number for display
    }));
  }, [guests, currentPage, perPage]);

  if (isLoading && guests.length === 0) {
    return (
      <div className={styles.container}>
        <p>Loading guests...</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.container}>
        {successMessage && (
          <div style={{ color: COLORS.successGreen, marginBottom: "1rem" }}>
            <span style={{ marginRight: "0.5rem" }}>✓</span>
            {successMessage}
          </div>
        )}
        {error && (
          <div style={{ color: COLORS.errorRed, marginBottom: "1rem" }}>
            Error: {error}
          </div>
        )}

        {/* Header with Add Button */}
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Guests List</h3>
          <CTAButton
            text="Add New Guest"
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
            style={{
              opacity: isLoading || isSubmitting ? 0.6 : 1,
              pointerEvents: isLoading || isSubmitting ? "none" : "auto",
            }}
          />
        </div>

        {/* Table */}
        <Table columns={columns} data={paginatedGuests} />

        {/* Pagination */}
        <Pagination
          page={currentPage}
          setPage={setCurrentPage}
          total={guests.length}
          perPage={perPage}
        />
      </div>

      {/* Add Guest Modal */}
      <AddGuestModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        initialData={
          editingGuest
            ? {
                firstName: editingGuest.fullName.split(" ")[0] || "",
                lastName:
                  editingGuest.fullName.split(" ").slice(1).join(" ") || "",
                phoneNumber: editingGuest.phoneNumber,
                dateOfBirth: editingGuest.dob
                  ? convertFromISODate(editingGuest.dob)
                  : "",
                emailAddress: editingGuest.emailId,
              }
            : null
        }
      />

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Guest"
        message={`Are you sure you want to delete ${deleteGuest?.fullName}? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </>
  );
}
