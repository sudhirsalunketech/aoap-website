"use client";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

// Types
import type { UpdateRequest } from "../../types/account";

// Components
import Pagination from "@/components/common/pagination";
import CTAButton from "../common/CTAButton";
import CTAButtonV2 from "../common/CTAButtonV2";

const getStatusClass = (status: string) => {
  if (!status)
    return "bg-[var(--status-submitted-bg)] text-[var(--status-submitted-text)]";
  const normalizedStatus = status.toUpperCase().replace(/\s+/g, "_");

  if (normalizedStatus === "SUBMITTED")
    return "bg-[var(--status-submitted-bg)] text-[var(--status-submitted-text)]";
  if (normalizedStatus === "IN_PROGRESS")
    return "bg-[var(--status-in-progress-bg)] text-[var(--status-in-progress-text)]";
  if (normalizedStatus === "COMPLETED")
    return "bg-[var(--status-completed-bg)] text-[var(--status-completed-text)]";
  if (normalizedStatus === "REJECTED")
    return "bg-[var(--status-rejected-bg)] text-[var(--status-rejected-text)]";
  return "bg-[var(--status-submitted-bg)] text-[var(--status-submitted-text)]";
};

const DUMMY_REQUESTS: UpdateRequest[] = [
  {
    srNo: 1,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "I would like to change the dates from Nov 7 to Nov 10.",
    status: "Submitted",
    statusColor: "",
  },
  {
    srNo: 2,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    status: "In Progress",
    statusColor: "",
  },
  {
    srNo: 3,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    status: "Completed",
    statusColor: "",
  },
  {
    srNo: 1,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "I would like to change the dates from Nov 7 to Nov 10.",
    status: "Submitted",
    statusColor: "",
  },
  {
    srNo: 2,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    status: "In Progress",
    statusColor: "",
  },
  {
    srNo: 3,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    status: "Completed",
    statusColor: "",
  },
  {
    srNo: 1,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "I would like to change the dates from Nov 7 to Nov 10.",
    status: "Submitted",
    statusColor: "",
  },
  {
    srNo: 2,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    status: "In Progress",
    statusColor: "",
  },
  {
    srNo: 3,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    status: "Completed",
    statusColor: "",
  },
];

export default function SendUpdateRequestView() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isBookingIdDropdownOpen, setIsBookingIdDropdownOpen] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const perPage = 10;
  const mobileLabelClass =
    "text-sm font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]";
  const mobileValueClass =
    "text-sm font-normal text-[var(--request-mobile-value-text)]";

  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
    return DUMMY_REQUESTS.slice(startIndex, endIndex).map((request, index) => ({
      ...request,
      srNo: startIndex + index + 1,
    }));
  }, [currentPage, perPage]);

  const bookingIdOptions = useMemo(
    () =>
      Array.from(new Set(DUMMY_REQUESTS.map((request) => request.bookingId))),
    []
  );

  const handleRequestSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!bookingId) return;
    setIsModalOpen(false);
    setIsBookingIdDropdownOpen(false);
    setBookingId("");
    setSubject("");
    setMessage("");
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="hidden items-center justify-between md:flex">
        <h3 className="font-['Syne'] text-lg font-semibold text-[var(--brand-black)]">
          Request Status
        </h3>
        <CTAButton
          text="Create New Request"
          bgColor="var(--brand-orange)"
          textColor="var(--white)"
          iconBackgroundColor="var(--white)"
          isMobile={false}
          onClick={() => setIsModalOpen(true)}
          icon={
            <span className="material-symbols-outlined text-xs leading-none text-[var(--brand-orange)]">
              add
            </span>
          }
          className="rounded-full px-4 text-xs font-semibold"
        />
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        <h3 className="font-['Syne'] text-lg font-semibold leading-[1.1] text-[var(--brand-black)]">
          Request Status
        </h3>
        <CTAButton
          text="Create New Request"
          bgColor="var(--brand-orange)"
          textColor="var(--white)"
          iconBackgroundColor="var(--white)"
          isMobile={false}
          onClick={() => setIsModalOpen(true)}
          icon={
            <span className="material-symbols-outlined text-xs leading-none text-[var(--brand-orange)]">
              add
            </span>
          }
          className="w-fit py-6 rounded-full px-5 text-base font-semibold"
        />
      </div>

      <div className="space-y-3 md:hidden">
        {paginatedRequests.map((request) => (
          <article
            key={`${request.bookingId}-${request.srNo}`}
            className="rounded-2xl border border-[var(--pale-gray)] bg-white px-4 py-3"
          >
            <div className="flex items-center justify-between border-b border-[var(--pale-gray)] pb-2">
              <p className={mobileLabelClass}>SR. NO.</p>
              <p className={`${mobileValueClass} text-right`}>{request.srNo}</p>
            </div>

            <div className="mt-2 flex items-start justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
              <div>
                <p className={mobileLabelClass}>ACTIONS</p>
              </div>
              <span
                className={`inline-flex min-w-[102px] items-center justify-center rounded-full px-3 py-1 text-[13px] font-semibold ${getStatusClass(request.status)}`}
              >
                {request.status}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
              <p className={mobileLabelClass}>BOOKING ID</p>
              <p className={`${mobileValueClass} text-right`}>
                {request.bookingId}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
              <p className={mobileLabelClass}>REQUESTED DATE</p>
              <p className={`${mobileValueClass} text-right`}>
                {request.requestedDate}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--pale-gray)] pb-2">
              <p className={mobileLabelClass}>SUBJECT</p>
              <p className={`${mobileValueClass} text-right`}>
                {request.subject}
              </p>
            </div>

            <div className="mt-2">
              <p className={mobileLabelClass}>MESSAGE</p>
              <p className={mobileValueClass}>{request.message}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-md bg-white md:block">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[var(--light-orange-100)]">
            <tr>
              <th className="w-[8%] whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-xs font-semibold uppercase text-[var(--accent-dark)]">
                SR. NO.
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-xs font-semibold uppercase text-[var(--accent-dark)]">
                BOOKING ID
              </th>
              <th className="w-[14%] whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-xs font-semibold uppercase text-[var(--accent-dark)]">
                REQUESTED DATE
              </th>
              <th className="w-[20%] whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-xs font-semibold uppercase text-[var(--accent-dark)]">
                SUBJECT
              </th>
              <th className="w-[31%] whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-xs font-semibold uppercase text-[var(--accent-dark)]">
                MESSAGE
              </th>
              <th className="w-[15%] whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-xs font-semibold uppercase text-[var(--accent-dark)]">
                STATUS
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedRequests.map((request) => (
              <tr
                key={`${request.bookingId}-${request.srNo}`}
                className="border-b border-[var(--pale-gray)]"
              >
                <td className="whitespace-nowrap px-4 py-3 text-center font-['Poppins'] text-sm font-normal text-black">
                  {request.srNo}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-center font-['Poppins'] text-sm font-normal text-black">
                  {request.bookingId}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-center font-['Poppins'] text-sm font-normal text-black">
                  {request.requestedDate}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-sm font-normal text-black">
                  {request.subject}
                </td>
                <td className="overflow-hidden text-ellipsis whitespace-nowrap px-4 py-3 text-left font-['Poppins'] text-sm font-normal text-black">
                  {request.message}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-center font-['Poppins'] text-sm font-normal text-black">
                  <span
                    className={`inline-flex min-w-[90px] items-center justify-center rounded-full px-2 py-1 text-sm font-semibold ${getStatusClass(request.status)}`}
                  >
                    {request.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        page={currentPage}
        setPage={setCurrentPage}
        total={DUMMY_REQUESTS.length}
        perPage={perPage}
      />

      {isMounted &&
        isModalOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-end bg-black/55 md:block">
            <div className="absolute bottom-0 left-0 right-0 z-[10000] flex w-full max-w-full flex-col overflow-visible rounded-t-[22px] bg-white md:relative md:ml-auto md:h-full md:rounded-none md:rounded-tl-3xl md:max-w-[35%] md:min-w-[360px] lg:max-w-[33%]">
              <div className="flex items-center justify-between border-b border-[var(--pale-gray)] px-6 py-5">
                <h2 className="font-['Syne'] text-2xl font-semibold leading-[1.05] text-[var(--brand-black)]">
                  Create New Request
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setIsBookingIdDropdownOpen(false);
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--off-white)] md:rounded-none md:bg-transparent"
                  aria-label="Close request modal"
                >
                  <span className="material-symbols-outlined text-2xl leading-none">
                    close
                  </span>
                </button>
              </div>

              <form
                onSubmit={handleRequestSubmit}
                className="flex flex-1 flex-col px-6 pb-8 pt-5"
              >
                <label className="mb-2 block font-['Poppins'] text-base font-semibold leading-none text-[var(--brand-black)]">
                  Booking ID{" "}
                  <span className="text-[var(--required-field-asterisk)]">
                    *
                  </span>
                </label>
                <div className="relative hidden md:block">
                  <select
                    value={bookingId}
                    onChange={(event) => {
                      setBookingId(event.target.value);
                      setIsBookingIdDropdownOpen(false);
                    }}
                    className="h-[45px] w-full appearance-none rounded-[10px] border border-border-light-blue bg-white px-4 pr-10 font-['Poppins'] text-base text-[var(--brand-black)] outline-none transition-colors focus:border-[var(--brand-black)]"
                  >
                    <option value="" disabled>
                      Select Booking ID
                    </option>
                    {bookingIdOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-2xl">
                    arrow_drop_down
                  </span>
                </div>

                <div className="relative md:hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setIsBookingIdDropdownOpen((previous) => !previous)
                    }
                    className="flex h-[45px] w-full items-center justify-between rounded-[10px] border border-border-light-blue bg-white px-4 text-left font-['Poppins'] text-sm text-[var(--brand-black)]"
                    aria-haspopup="listbox"
                    aria-expanded={isBookingIdDropdownOpen}
                  >
                    <span>{bookingId || "Select Booking ID"}</span>
                    <span className="material-symbols-outlined text-2xl text-[var(--brand-black)]">
                      arrow_drop_down
                    </span>
                  </button>

                  {isBookingIdDropdownOpen && (
                    <div
                      className="absolute left-0 top-[calc(100%+6px)] z-[10020] w-full rounded-[10px] border border-[var(--border-light-blue)] bg-white shadow-md"
                      role="listbox"
                    >
                      {bookingIdOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setBookingId(option);
                            setIsBookingIdDropdownOpen(false);
                          }}
                          className="flex h-[45px] w-full items-center px-4 text-left font-['Poppins'] text-sm text-[var(--brand-black)] first:rounded-t-[10px] last:rounded-b-[10px] hover:bg-[var(--light-orange-100)]"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <label className="mb-2 mt-6 block font-['Poppins'] text-base font-semibold leading-none text-[var(--brand-black)]">
                  Subject{" "}
                  <span className="text-[var(--required-field-asterisk)]">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="Enter the Subject for your Request"
                  className="h-[45px] w-full rounded-[10px] border border-[var(--border-light-blue)] bg-white px-4 font-['Poppins'] text-sm text-[var(--brand-black)] outline-none transition-colors focus:border-[var(--brand-black)]"
                  required
                />

                <label className="mb-2 mt-6 block font-['Poppins'] text-base font-semibold leading-none text-[var(--brand-black)]">
                  Message{" "}
                  <span className="text-[var(--required-field-asterisk)]">
                    *
                  </span>
                </label>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Enter the Message for your Request"
                  className="min-h-[106px] w-full resize-none rounded-[10px] border border-[var(--border-light-blue)] bg-white px-4 py-3 font-['Poppins'] text-sm text-[var(--brand-black)] outline-none transition-colors focus:border-[var(--brand-black)]"
                  required
                />

                <div className="mt-8 flex justify-center">
                  <CTAButtonV2
                    text="Submit Request"
                    type="submit"
                    variant="orange"
                    iconSrc="/images/svg/arrow-forward.svg"
                    className="h-[35px] pl-6 pr-1 text-xl font-semibold"
                    textClassName="text-base font-semibold"
                    iconWrapperClassName="h-8 w-8"
                  />
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
