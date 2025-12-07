"use client";

import { useState } from "react";
import type { Guest } from "../../types/account";
import Table, { type TableColumn } from "../common/Table";
import styles from "./styles/SavedGuestsView.module.scss";
import AddGuestModal from "./AddGuestModal";

const mockGuests: Guest[] = [
  {
    srNo: 1,
    fullName: "Hannah Capling",
    age: 28,
    phoneNumber: "+1 512-670-3353",
    emailId: "hanahcapling@gmail.com",
  },
  {
    srNo: 2,
    fullName: "Dylan Sr. Capling",
    age: 59,
    phoneNumber: "+1 512-670-3352",
    emailId: "dcap@gmail.com",
  },
  {
    srNo: 3,
    fullName: "Emmet Capling",
    age: 7,
    phoneNumber: "NA",
    emailId: "NA",
  },
];

const columns: TableColumn<Guest>[] = [
  { key: "srNo", label: "SR. NO." },
  { key: "fullName", label: "FULL NAME" },
  { key: "age", label: "AGE" },
  { key: "phoneNumber", label: "PHONE NUMBER" },
  { key: "emailId", label: "EMAIL ID" },
  {
    key: "actions",
    label: "ACTIONS",
    render: () => (
      <div className={styles.actionsContainer}>
        <button className={styles.actionButton}>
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
        <button className={styles.actionButton}>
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

export default function SavedGuestsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (formData: {
    firstName: string;
    lastName: string;
    phoneCode: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  }) => {
    // Handle form submission here
    console.log("Form submitted:", formData);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className={styles.container}>
        {/* Header with Add Button */}
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Guests List</h3>
          <button
            className={styles.addButton}
            onClick={() => setIsModalOpen(true)}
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
        <Table columns={columns} data={mockGuests} />
      </div>

      {/* Add Guest Modal */}
      <AddGuestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </>
  );
}
