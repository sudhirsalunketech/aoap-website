"use client";

import {
  createGuestContact,
  deleteGuestContact,
  getGuestContactById,
  hardDeleteGuestContact,
  updateGuestContact,
  type GuestContact,
  getGuestContacts,
} from "@/lib/api/guestsManagement";
import { getErrorMessage } from "@/lib/utils";
import { useEffect, useState } from "react";
import type { Guest } from "../../types/account";
import Table, { type TableColumn } from "../common/Table";
import AddGuestModal from "./AddGuestModal";
import styles from "./styles/SavedGuestsView.module.scss";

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

// Helper function to convert MM/DD/YYYY to YYYY-MM-DD (ISO 8601)
const convertToISODate = (dateString: string): string => {
  if (!dateString) return "";

  // Trim whitespace
  const trimmed = dateString.trim();

  // Try to parse MM/DD/YYYY format
  const parts = trimmed.split("/");
  if (parts.length === 3) {
    const month = parts[0].padStart(2, "0");
    const day = parts[1].padStart(2, "0");
    const year = parts[2];

    // Validate the date is valid
    const date = new Date(`${year}-${month}-${day}`);
    if (!isNaN(date.getTime())) {
      return `${year}-${month}-${day}`;
    }
  }

  // If already in YYYY-MM-DD format, return as-is
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  return ""; // Return empty string if format is invalid
};

// Helper function to extract guestId from JWT token
const getGuestIdFromToken = (): string => {
  const token = localStorage.getItem("token");
  if (!token) return "2"; // Default fallback

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub || "2"; // 'sub' typically contains the user/guest ID
  } catch {
    return "2"; // Fallback if token parsing fails
  }
};

// Helper function to convert YYYY-MM-DD back to MM/DD/YYYY for display
const convertFromISODate = (isoDate: string): string => {
  if (!isoDate) return "";

  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [, year, month, day] = match;
    return `${parseInt(month)}/${parseInt(day)}/${year}`;
  }

  return isoDate;
};

export default function SavedGuestsView() {
  const [guests, setGuests] = useState<GuestWithId[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<GuestWithId | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Function to fetch guests data from API
  const fetchGuestsData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch all guest contacts
      const response = await getGuestContacts();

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

      const mobile = formatPhoneNumber(
        formData.phoneCode,
        formData.phoneNumber
      );

      const guestOwnerId = getGuestIdFromToken();
      const isoDate = convertToISODate(formData.dateOfBirth);

      // Debug logging
      console.log("Original date:", formData.dateOfBirth);
      console.log("Converted ISO date:", isoDate);

      // Validate date conversion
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

      console.log("Payload being sent:", payload);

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
      const error = err as {
        response?: { status?: number };
      };
      if (error.response?.status === 401) {
        setError(
          "Unauthorized. Please ensure you are logged in and have a valid authentication token."
        );
      } else {
        setError(getErrorMessage(err, "Failed to create guest"));
      }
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

      // Check if token exists before making API call
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (!token) {
        setError("Please log in to update a guest.");
        setIsSubmitting(false);
        return;
      }

      const mobile = formatPhoneNumber(
        formData.phoneCode,
        formData.phoneNumber
      );
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.emailAddress,
        mobile: mobile === "NA" ? "" : mobile,
        dob: formData.dateOfBirth,
        displayName: `${formData.firstName} ${formData.lastName}`,
        isActive: true,
      };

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
      } else {
        setError(response.message || "Failed to update guest");
      }
    } catch (err: unknown) {
      const error = err as {
        response?: { status?: number };
      };
      if (error.response?.status === 401) {
        setError(
          "Unauthorized. Please ensure you are logged in and have a valid authentication token."
        );
      } else {
        setError(getErrorMessage(err, "Failed to update guest"));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (guest: GuestWithId) => {
    try {
      setIsLoading(true);
      setError(null);

      // Check if token exists before making API call
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (!token) {
        setError("Please log in to delete a guest.");
        setIsLoading(false);
        return;
      }

      const response = await deleteGuestContact(guest.id);

      if (response.statusCode === 200) {
        setGuests((prevGuests) =>
          prevGuests
            .filter((g) => g.id !== guest.id)
            .map((g, index) => ({ ...g, srNo: index + 1 }))
        );
      } else {
        setError(response.message || "Failed to delete guest");
      }
    } catch (err: unknown) {
      const error = err as {
        response?: { status?: number };
      };
      if (error.response?.status === 401) {
        setError(
          "Unauthorized. Please ensure you are logged in and have a valid authentication token."
        );
      } else {
        setError(getErrorMessage(err, "Failed to delete guest"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleHardDelete = async (guestId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await hardDeleteGuestContact(guestId);

      if (response.statusCode === 200) {
        setGuests((prevGuests) =>
          prevGuests
            .filter((g) => g.id !== guestId)
            .map((g, index) => ({ ...g, srNo: index + 1 }))
        );
      } else {
        setError(response.message || "Failed to hard delete guest");
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to hard delete guest"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (guest: GuestWithId) => {
    setEditingGuest(guest);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingGuest(null);
    setError(null);
  };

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

  const columns: TableColumn<GuestWithId>[] = [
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
            onClick={() => handleDelete(row)}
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
  ];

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
        {error && (
          <div style={{ color: "red", marginBottom: "1rem" }}>
            Error: {error}
          </div>
        )}

        {/* Header with Add Button */}
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Guests List</h3>
          <button
            className={styles.addButton}
            onClick={() => setIsModalOpen(true)}
            disabled={isLoading || isSubmitting}
          >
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
            Add New Guest
          </button>
        </div>

        {/* Table */}
        <Table columns={columns} data={guests} />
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
    </>
  );
}
