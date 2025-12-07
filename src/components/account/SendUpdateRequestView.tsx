"use client";

import { useState } from "react";
import type { UpdateRequest } from "../../types/account";
import Table, { type TableColumn } from "../common/Table";
import styles from "./styles/SendUpdateRequestView.module.scss";

const mockRequests: UpdateRequest[] = [
  {
    srNo: 1,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "I would like to change the dates from Nov 7,...",
    status: "Submitted",
    statusColor: "bg-green-500",
  },
  {
    srNo: 2,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur...",
    status: "In Progress",
    statusColor: "bg-[#F5A039]",
  },
  {
    srNo: 3,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur...",
    status: "Completed",
    statusColor: "bg-blue-400",
  },
];

const getStatusClass = (status: string) => {
  switch (status) {
    case "Submitted":
      return styles.statusSubmitted;
    case "In Progress":
      return styles.statusInProgress;
    case "Completed":
      return styles.statusCompleted;
    default:
      return styles.statusSubmitted;
  }
};

const columns: TableColumn<UpdateRequest>[] = [
  { key: "srNo", label: "SR. NO." },
  { key: "bookingId", label: "BOOKING ID" },
  { key: "requestedDate", label: "REQUESTED DATE" },
  { key: "subject", label: "SUBJECT" },
  { key: "message", label: "MESSAGE" },
  {
    key: "status",
    label: "ACTIONS",
    render: (status: unknown) => (
      <span
        className={`${styles.statusBadge} ${getStatusClass(status as string)}`}
      >
        {status as string}
      </span>
    ),
  },
];

export default function SendUpdateRequestView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    bookingId: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className={styles.container}>
        {/* Header with Create Button */}
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Request Status</h3>
          <button
            className={styles.createButton}
            onClick={() => setIsModalOpen(true)}
          >
            <svg
              className={styles.createButtonIcon}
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
            Create New Request
          </button>
        </div>

        {/* Table */}
        <Table columns={columns} data={mockRequests} />
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[1000] flex justify-end animate-[fadeIn_0.3s_ease-out]"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Modal Content */}
          <div
            className="w-[30%] h-full bg-white flex flex-col shadow-xl animate-[slideInRight_0.3s_ease-out] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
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
              className="flex-1 flex flex-col p-6 space-y-6"
            >
              {/* Booking ID Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Booking ID <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.bookingId}
                    onChange={(e) =>
                      setFormData({ ...formData, bookingId: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent appearance-none bg-white pr-10"
                  >
                    <option value="">Select Booking ID</option>
                    <option value="#2145638">#2145638</option>
                    <option value="#2145639">#2145639</option>
                    <option value="#2145640">#2145640</option>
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

              {/* Subject Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                />
              </div>

              {/* Message Textarea */}
              <div className="flex-1 flex flex-col">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  placeholder="Enter the Message for your Request"
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  className="bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  Submit Request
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
      )}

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
