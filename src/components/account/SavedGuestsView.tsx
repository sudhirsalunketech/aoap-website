"use client";

import { getGuestById } from "@/lib/api/guests";
import {
  createGuest,
  deleteGuest,
  hardDeleteGuest,
  updateGuest,
} from "@/lib/api/guestsManagement";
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

export default function SavedGuestsView() {
  const [guests, setGuests] = useState<GuestWithId[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<GuestWithId | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch guests data when component mounts
  useEffect(() => {
    const fetchGuestsData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Temporarily using getGuestById with guest_id 2 (same as YourDetailsView)
        const guestId = "2";
        const response = await getGuestById(guestId);

        if (response.success && response.data) {
          const guestData = response.data;
          const profile = guestData.profile;
          const fullName = profile
            ? `${profile.firstName} ${profile.lastName}`
            : guestData.email?.split("@")[0] || "Guest";
          const age = profile?.dob ? calculateAge(profile.dob) : 0;

          const mappedGuest: GuestWithId = {
            id: guestData.guestId,
            srNo: 1,
            fullName: fullName,
            age: age,
            phoneNumber: guestData.mobile || "NA",
            emailId: guestData.email || "NA",
          };

          setGuests([mappedGuest]);
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { status?: number; data?: { message?: string } };
          message?: string;
        };
        if (error.response?.status === 401) {
          setError(
            "Unauthorized. Please ensure you are logged in and have a valid authentication token."
          );
        } else if (error.response?.status === 404) {
          setError(
            "Guests endpoint not found. Please ensure the GET /api/guests endpoint is implemented on the backend."
          );
        } else {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Failed to load guests data"
          );
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchGuestsData();
  }, []); // Empty dependency array - fetch once on mount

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
      const payload = {
        email: formData.emailAddress,
        mobile: mobile === "NA" ? "" : mobile,
        isRegistered: true,
      };

      // Try to create guest via API
      try {
        const response = await createGuest(payload);

        if (response.success) {
          const newGuest: GuestWithId = {
            id:
              (response.data as { guestId?: string })?.guestId ||
              Date.now().toString(),
            srNo: guests.length + 1,
            fullName: `${formData.firstName} ${formData.lastName}`,
            age: calculateAge(formData.dateOfBirth),
            phoneNumber: mobile,
            emailId: formData.emailAddress,
          };

          setGuests([...guests, newGuest]);
          setIsModalOpen(false);
          setEditingGuest(null);
        } else {
          setError(response.message || "Failed to create guest");
        }
      } catch (apiError) {
        // If API call fails (e.g., 401), create guest locally with random ID
        const randomId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const newGuest: GuestWithId = {
          id: randomId,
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
        response?: { status?: number; data?: { message?: string } };
        message?: string;
      };
      if (error.response?.status === 401) {
        setError(
          "Unauthorized. Please ensure you are logged in and have a valid authentication token."
        );
      } else {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to create guest"
        );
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
        email: formData.emailAddress,
        mobile: mobile === "NA" ? "" : mobile,
        isActive: true,
      };

      const response = await updateGuest(guestId, payload);

      if (response.success) {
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
        response?: { status?: number; data?: { message?: string } };
        message?: string;
      };
      if (error.response?.status === 401) {
        setError(
          "Unauthorized. Please ensure you are logged in and have a valid authentication token."
        );
      } else {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to update guest"
        );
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

      const response = await deleteGuest(guest.id);

      if (response.success) {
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
        response?: { status?: number; data?: { message?: string } };
        message?: string;
      };
      if (error.response?.status === 401) {
        setError(
          "Unauthorized. Please ensure you are logged in and have a valid authentication token."
        );
      } else {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to delete guest"
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleHardDelete = async (guestId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await hardDeleteGuest(guestId);

      if (response.success) {
        setGuests((prevGuests) =>
          prevGuests
            .filter((g) => g.id !== guestId)
            .map((g, index) => ({ ...g, srNo: index + 1 }))
        );
      } else {
        setError(response.message || "Failed to hard delete guest");
      }
    } catch (err: unknown) {
      const error = err as {
        response?: { status?: number; data?: { message?: string } };
        message?: string;
      };
      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to hard delete guest"
      );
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
      />
    </>
  );
}
