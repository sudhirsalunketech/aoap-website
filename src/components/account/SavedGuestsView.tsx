"use client";

import { isAxiosError } from "axios";
import { Plus, SquarePen, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

// Components
import SavedGuestFormModal from "@/components/account/SavedGuestFormModal";
import CTAButton from "@/components/common/CTAButton";
import Table, { type TableColumn } from "@/components/common/Table";
import TruncatedText from "@/components/common/TruncatePopUp";
// API
import EmptyState from "@/components/account/EmptyState";
import styles from "@/components/account/styles/SavedGuestsView.module.scss";
import {
  createGuestContact,
  getGuestContacts,
  hardDeleteGuestContact,
  updateGuestContact,
  type SavedGuestFormModalPayload,
} from "@/lib/api/savedGuest";

import { showToast } from "@/lib/toast";
import { getFullName } from "@/lib/utils";
import { GuestRow, GuestType } from "@/types";

export default function SavedGuestsView() {
  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [isGuestModalOpen, setIsGuestModalOpen] = useState<boolean>(false);
  const [editingGuest, setEditingGuest] = useState<GuestRow | null>(null);
  const [guestToDelete, setGuestToDelete] = useState<GuestRow | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadGuests = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await getGuestContacts(undefined, 1, 100);

      if (response.statusCode === 200 && Array.isArray(response.data)) {
        const mapped: GuestRow[] = response.data.map((g, index) => ({
          id: g.guestContactId,
          srNo: index + 1,
          fullName: getFullName(g.firstName, g.lastName),
          type: g.type ?? GuestType.ADULT,
          phoneNumber: g.mobile || "NA",
          emailId: g.email || "NA",
        }));

        setGuests(mapped);
      }
    } catch (err) {
      setError("Failed to load guests");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    setIsMounted(true);
    void loadGuests();
  }, []);

  const handleGuestSubmit = async ({
    id,
    firstName,
    lastName,
    type,
    phoneCode,
    phoneNumber,
    email,
  }: SavedGuestFormModalPayload) => {
    setError(null);

    const mobile =
      phoneNumber.trim() === "" ? "" : `${phoneCode} ${phoneNumber}`.trim();

    try {
      setIsLoading(true);

      if (id) {
        const response = await updateGuestContact(id, {
          firstName,
          lastName,
          email,
          mobile,
          displayName: getFullName(firstName, lastName),
          type,
          isActive: true,
        });

        if (response?.statusCode === 200) {
          showToast.success(
            "Success",
            response?.message || "Guest updated successfully."
          );
        }
      } else {
        const response = await createGuestContact({
          guestOwnerId: localStorage.getItem("guestId") ?? "",
          firstName,
          lastName,
          email,
          mobile,
          displayName: getFullName(firstName, lastName),
          type,
        });
        if (response?.statusCode === 201) {
          showToast.success(
            "Success",
            response?.message || "Guest saved successfully."
          );
        }
      }

      await loadGuests();
    } catch (error) {
      if (isAxiosError(error)) {
        showToast.error(
          "Error",
          error.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
      setIsGuestModalOpen(false);
      setEditingGuest(null);
    }
  };

  const handleDeleteGuest = async () => {
    if (!guestToDelete) return;

    try {
      setIsLoading(true);

      const response = await hardDeleteGuestContact(guestToDelete.id);

      if (response?.statusCode === 200) {
        showToast.success("Success", "Guest deleted successfully.");
      }

      setGuests((prev) =>
        prev
          .filter((g) => g.id !== guestToDelete.id)
          .map((g, index) => ({
            ...g,
            srNo: index + 1,
          }))
      );
    } catch (error) {
      if (isAxiosError(error)) {
        showToast.error(
          "Error",
          error.response?.data?.message ||
            "Failed to delete guest. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
      setIsDeleteModalOpen(false);
      setGuestToDelete(null);
    }
  };

  const mobileLabelClass =
    "text-sm font-semibold uppercase tracking-tighter text-[var(--request-mobile-label-text)]";
  const mobileValueClass =
    "text-sm font-normal text-[var(--request-mobile-value-text)]";
  const mobileTruncateValueClass = `${mobileValueClass} min-w-0 max-w-[58%] text-right`;

  const columns: TableColumn<GuestRow>[] = [
    { key: "srNo", label: "SR. NO." },
    {
      key: "fullName",
      label: "FULL NAME",
      minWidth: "8rem",
      render: (_value, row) => (
        <TruncatedText text={row.fullName} className="max-w-44" />
      ),
    },
    { key: "type", label: "TYPE" },
    { key: "phoneNumber", label: "PHONE NUMBER" },
    {
      key: "emailId",
      label: "EMAIL ID",
      minWidth: "10rem",
      render: (_value, row) => (
        <TruncatedText text={row.emailId} className="max-w-52" />
      ),
    },
    {
      key: "actions",
      label: "ACTIONS",
      render: (_value, row) => (
        <div className={styles.actionsContainer}>
          <button
            className={styles.actionButton}
            type="button"
            onClick={() => {
              setGuestToDelete(row);
              setIsDeleteModalOpen(true);
            }}
          >
            <Trash2
              className={styles.actionButtonIcon}
              size={16}
              strokeWidth={2}
              aria-hidden
            />
          </button>
          <button
            className={styles.actionButton}
            type="button"
            onClick={() => {
              setEditingGuest(row);
              setIsGuestModalOpen(true);
            }}
          >
            <SquarePen
              className={styles.actionButtonIcon}
              size={16}
              strokeWidth={2}
              aria-hidden
            />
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
          <div className="hidden md:block">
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
                    <Plus
                      className="text-[var(--brand-orange)]"
                      size={14}
                      strokeWidth={2}
                      aria-hidden
                    />
                  }
                />
              </div>

              {error && <p className={styles.textError}>{error}</p>}
              <Table columns={columns} data={guests} />
            </div>
          </div>

          <div className="md:hidden">
            <div className="flex flex-col gap-3">
              <h3 className="font-['Syne'] text-lg font-semibold leading-[1.1] text-[var(--brand-black)]">
                Guests List
              </h3>
              <CTAButton
                text="Add New Guest"
                bgColor="var(--brand-orange)"
                textColor="var(--white)"
                iconBackgroundColor="var(--white)"
                isMobile={false}
                onClick={() => setIsGuestModalOpen(true)}
                icon={
                  <span className="material-symbols-outlined text-xs leading-none text-[var(--brand-orange)]">
                    add
                  </span>
                }
                className="w-fit py-6 rounded-full px-5 text-base font-semibold"
              />
            </div>
            {error && <p className={`${styles.textError} mt-3`}>{error}</p>}
            <div className="mt-4 space-y-3">
              {guests.map((row) => (
                <article
                  key={row.id}
                  className="rounded-2xl border border-[var(--pale-gray)] bg-white px-4 py-3"
                >
                  <div className="flex items-center justify-between border-b border-[var(--pale-gray)] pb-2">
                    <p className={mobileLabelClass}>SR. NO.</p>
                    <p className={`${mobileValueClass} text-right`}>
                      {row.srNo}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
                    <p className={mobileLabelClass}>FULL NAME</p>
                    <div className={mobileTruncateValueClass}>
                      <TruncatedText text={row.fullName} tooltipAlign="end" />
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
                    <p className={mobileLabelClass}>PHONE NUMBER</p>
                    <p className={`${mobileValueClass} text-right`}>
                      {row.phoneNumber}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
                    <p className={mobileLabelClass}>EMAIL ID</p>
                    <div className={mobileTruncateValueClass}>
                      <TruncatedText text={row.emailId} tooltipAlign="end" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <button
                      className={styles.actionButton}
                      type="button"
                      aria-label="Delete guest"
                      onClick={() => {
                        setGuestToDelete(row);
                        setIsDeleteModalOpen(true);
                      }}
                    >
                      <Trash2
                        className={styles.actionButtonIcon}
                        size={16}
                        strokeWidth={2}
                        aria-hidden
                      />
                    </button>
                    <button
                      className={styles.actionButton}
                      type="button"
                      aria-label="Edit guest"
                      onClick={() => {
                        setEditingGuest(row);
                        setIsGuestModalOpen(true);
                      }}
                    >
                      <SquarePen
                        className={styles.actionButtonIcon}
                        size={16}
                        strokeWidth={2}
                        aria-hidden
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </>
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
                onClick={handleDeleteGuest}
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
          onSubmit={handleGuestSubmit}
        />
      )}
    </>
  );
}
