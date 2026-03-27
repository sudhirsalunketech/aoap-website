"use client";

import { useEffect, useState } from "react";

// Components
import Table, { type TableColumn } from "../common/Table";
import CTAButton from "../common/CTAButton";
import SavedGuestFormModal from "./SavedGuestFormModal";

// API
import {
  createGuestContact,
  getGuestContacts,
  updateGuestContact,
} from "@/lib/api/guestsContactManagement";
import { deleteSavedGuest } from "@/lib/api/savedGuests";

// Styles
import styles from "./styles/SavedGuestsView.module.scss";
import EmptyState from "./EmptyState";

export type GuestRow = {
  id: string;
  srNo: number;
  fullName: string;
  type: string;
  phoneNumber: string;
  emailId: string;
};

export default function SavedGuestsView() {
  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<GuestRow | null>(null);
  const [guestToDelete, setGuestToDelete] = useState<GuestRow | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  useEffect(() => {
    setIsMounted(true);

    const loadGuests = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await getGuestContacts(undefined, 1, 100);
        if (response.statusCode === 200 && Array.isArray(response.data)) {
          const mapped: GuestRow[] = response.data.map((g, index) => ({
            id: g.guestContactId,
            srNo: index + 1,
            fullName: g.displayName || `${g.firstName} ${g.lastName}`.trim(),
            type: "Adult", // API does not provide type; default
            phoneNumber: g.mobile || "NA",
            emailId: g.email || "NA",
          }));
          setGuests(mapped);
        }
      } catch (err) {
        console.error("Failed to load guests", err);
        setError("Failed to load guests");
      } finally {
        setIsLoading(false);
      }
    };

    void loadGuests();
  }, []);

  const columns: TableColumn<GuestRow>[] = [
    { key: "srNo", label: "SR. NO." },
    { key: "fullName", label: "FULL NAME" },
    { key: "type", label: "TYPE" },
    { key: "phoneNumber", label: "PHONE NUMBER" },
    { key: "emailId", label: "EMAIL ID" },
    {
      key: "actions",
      label: "ACTIONS",
      render: (_value, row) => (
        <div className={styles.actionsContainer}>
          <button
            className={styles.actionButton}
            type="button"
            onClick={() => {
              setEditingGuest(row);
              setIsGuestModalOpen(true);
            }}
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
            type="button"
            onClick={() => {
              setGuestToDelete(row);
              setIsDeleteModalOpen(true);
            }}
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

  return (
    <>
      {guests.length === 0 ? (
        <EmptyState
          imageSrc="/images/account/saved-guest.gif"
          title="No guests saved yet."
          subtitle="Add guest details once and book faster for your next trip."
          ctaText="Add New Guest"
          onClick={() => setIsGuestModalOpen(true)}
        />
      ) : (
        <>
          <div className={styles.container}>
            <div className={styles.header}>
              <h3 className={styles.headerTitle}>Guests List</h3>
              <CTAButton
                text="Add New Guest"
                bgColor={styles.brandOrange}
                textColor={styles.white}
                iconBackgroundColor={styles.white}
                isMobile={false}
                onClick={() => setIsGuestModalOpen(true)}
                icon={
                  <svg
                    className={styles.brandOrangeStroke}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 4v16m8-8H4" />
                  </svg>
                }
              />
            </div>

            {error && <p className={styles.textError}>{error}</p>}
            <Table columns={columns} data={guests} />
          </div>
        </>
      )}
      {toast && (
        <div
          className={`fixed right-4 top-4 z-[10050] rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.message}
        </div>
      )}

      {isDeleteModalOpen && guestToDelete && (
        <div
          className="fixed inset-0 z-[10060] flex items-center justify-center bg-black/40"
          onClick={() => {
            if (!isLoading) {
              setIsDeleteModalOpen(false);
              setGuestToDelete(null);
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold text-gray-900">
              Delete Guest
            </h2>
            <p className="mt-3 text-sm text-gray-700">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{guestToDelete.fullName}</span>?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isLoading}
                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setGuestToDelete(null);
                }}
              >
                No, Keep Guest
              </button>
              <button
                type="button"
                disabled={isLoading}
                className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-400"
                onClick={async () => {
                  if (!guestToDelete) return;
                  try {
                    setIsLoading(true);
                    await deleteSavedGuest(guestToDelete.id);
                    setGuests((prev) =>
                      prev
                        .filter((g) => g.id !== guestToDelete.id)
                        .map((g, index) => ({ ...g, srNo: index + 1 }))
                    );
                    setToast({
                      type: "success",
                      message: "Guest deleted successfully.",
                    });
                    setTimeout(() => setToast(null), 3000);
                  } catch (err) {
                    console.error("Failed to delete guest", err);
                    setToast({
                      type: "error",
                      message: "Failed to delete guest. Please try again.",
                    });
                    setTimeout(() => setToast(null), 3000);
                  } finally {
                    setIsLoading(false);
                    setIsDeleteModalOpen(false);
                    setGuestToDelete(null);
                  }
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {isMounted && isGuestModalOpen && (
        <SavedGuestFormModal
          mode={editingGuest ? "edit" : "create"}
          initialGuest={editingGuest}
          onClose={() => {
            setIsGuestModalOpen(false);
            setEditingGuest(null);
          }}
          onSubmit={async ({
            id,
            firstName,
            lastName,
            type,
            phoneCode,
            phoneNumber,
            email,
            dob,
          }) => {
            setError(null);
            const mobile =
              phoneNumber.trim() === ""
                ? ""
                : `${phoneCode} ${phoneNumber}`.trim();

            if (id) {
              // OPTIMISTIC UPDATE: update table first, then sync with API
              setGuests((prev) =>
                prev.map((g) =>
                  g.id === id
                    ? {
                        ...g,
                        fullName: `${firstName} ${lastName}`.trim(),
                        type,
                        phoneNumber: mobile || "NA",
                        emailId: email || "NA",
                      }
                    : g
                )
              );

              try {
                await updateGuestContact(id, {
                  firstName,
                  lastName,
                  email,
                  mobile,
                  dob,
                  displayName: `${firstName} ${lastName}`.trim(),
                  isActive: true,
                });

                setToast({
                  type: "success",
                  message: "Guest updated successfully.",
                });
                setTimeout(() => setToast(null), 3000);
              } catch (apiErr) {
                console.error("Failed to update guest on server", apiErr);
                setToast({
                  type: "error",
                  message:
                    "Guest updated locally but failed to save on server.",
                });
                setTimeout(() => setToast(null), 3000);
              }
            } else {
              // CREATE: optimistic update – show immediately in table, then sync with API
              const tempId = `temp-${Date.now()}`;
              const optimisticGuest: GuestRow = {
                id: tempId,
                srNo: guests.length + 1,
                fullName: `${firstName} ${lastName}`.trim(),
                type,
                phoneNumber: mobile || "NA",
                emailId: email || "NA",
              };

              setGuests((prev) => [...prev, optimisticGuest]);

              try {
                const response = await createGuestContact({
                  guestOwnerId: localStorage.getItem("guestId") ?? "",
                  firstName,
                  lastName,
                  email,
                  mobile,
                  // dob,
                  displayName: `${firstName} ${lastName}`.trim(),
                });

                if (response.statusCode === 200 && response.data) {
                  const apiGuest = response.data;
                  setGuests((prev) =>
                    prev.map((g) =>
                      g.id === tempId
                        ? {
                            ...g,
                            id: apiGuest.guestContactId,
                            fullName:
                              apiGuest.displayName ||
                              `${apiGuest.firstName} ${apiGuest.lastName}`.trim(),
                            phoneNumber: apiGuest.mobile || "NA",
                            emailId: apiGuest.email || "NA",
                          }
                        : g
                    )
                  );
                  setToast({
                    type: "success",
                    message: "Guest saved successfully.",
                  });
                  setTimeout(() => setToast(null), 3000);
                } else if (
                  response.statusCode === 409 ||
                  response.message.toLowerCase().includes("already")
                ) {
                  // Duplicate or validation error – remove optimistic row
                  setGuests((prev) =>
                    prev
                      .filter((g) => g.id !== tempId)
                      .map((g, index) => ({ ...g, srNo: index + 1 }))
                  );
                  setToast({
                    type: "error",
                    message:
                      "Guest already exists. Please use a different contact.",
                  });
                  setTimeout(() => setToast(null), 3000);
                }
              } catch (apiErr) {
                console.error("Failed to save guest", apiErr);
                // remove optimistic row on failure
                setGuests((prev) =>
                  prev
                    .filter((g) => g.id !== tempId)
                    .map((g, index) => ({ ...g, srNo: index + 1 }))
                );
                setToast({
                  type: "error",
                  message: "Unable to save guest right now. Please try again.",
                });
                setTimeout(() => setToast(null), 3000);
              }
            }

            setIsGuestModalOpen(false);
            setEditingGuest(null);
          }}
        />
      )}
    </>
  );
}
