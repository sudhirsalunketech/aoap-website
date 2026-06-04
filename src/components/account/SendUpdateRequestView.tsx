"use client";

import careerStyles from "@/components/ui/styles/careerform.module.scss";
import {
  createGuestUpdateRequest,
  listBookingRequests,
} from "@/lib/api/bookingRequests";
import { resolveMyActiveUpcomingBookingIdOptions } from "@/lib/api/bookings";
import { SEND_UPDATE_REQUEST_PREFILL_KEY } from "@/lib/constants";
import { showToast } from "@/lib/toast";
import {
  BookingRequestStatus,
  type BookingRequestRow,
} from "@/types/booking-requests";
import type { BookingIdOptionsLoadHint } from "@/types/bookings";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";

// Types
import type { UpdateRequest } from "../../types/account";

// Components
import Pagination from "@/components/common/pagination";
import CTAButton from "../common/CTAButton";
import CTAButtonV2 from "../common/CTAButtonV2";
import EmptyState from "./EmptyState";

const BOOKING_ID_ALLOWED_REGEX = /^[A-Za-z0-9#]+$/;
const SUBJECT_ALLOWED_REGEX = /^[A-Za-z0-9 ]+$/;
const BOOKING_ID_CLEAN_REGEX = /[^A-Za-z0-9#]/g;
const SUBJECT_CLEAN_REGEX = /[^A-Za-z0-9 ]/g;
const BOOKING_ID_MIN_LENGTH = 4;
const BOOKING_ID_MAX_LENGTH = 32;
const SUBJECT_MAX_LENGTH = 200;
const MESSAGE_MAX_LENGTH = 500;

const getStatusClass = (status: string) => {
  if (!status)
    return "bg-[var(--status-submitted-bg)] text-[var(--status-submitted-text)]";
  const normalizedStatus = status.toUpperCase().replace(/\s+/g, "_");

  if (normalizedStatus === BookingRequestStatus.SUBMITTED)
    return "bg-[var(--status-submitted-bg)] text-[var(--status-submitted-text)]";
  if (normalizedStatus === BookingRequestStatus.PENDING)
    return "bg-[var(--status-in-progress-bg)] text-[var(--status-in-progress-text)]";
  if (normalizedStatus === BookingRequestStatus.COMPLETED)
    return "bg-[var(--status-completed-bg)] text-[var(--status-completed-text)]";
  if (normalizedStatus === BookingRequestStatus.REJECTED)
    return "bg-[var(--status-rejected-bg)] text-[var(--status-rejected-text)]";
  return "bg-[var(--status-submitted-bg)] text-[var(--status-submitted-text)]";
};

type SendUpdateRequestPrefill = {
  openRequestModal?: boolean;
  bookingCode?: string;
};

const formatRequestedDate = (value?: string): string => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function SendUpdateRequestView() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isBookingIdDropdownOpen, setIsBookingIdDropdownOpen] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [bookingIdError, setBookingIdError] = useState("");
  const [subjectError, setSubjectError] = useState("");
  const [messageError, setMessageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requests, setRequests] = useState<UpdateRequest[]>([]);
  const [totalRequests, setTotalRequests] = useState(0);
  const [isRequestsLoading, setIsRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<UpdateRequest | null>(
    null
  );
  const [prefilledBookingId, setPrefilledBookingId] = useState("");
  const [apiBookingIds, setApiBookingIds] = useState<string[]>([]);
  const [isBookingIdsLoading, setIsBookingIdsLoading] = useState(false);
  const [bookingIdsLoadHint, setBookingIdsLoadHint] = useState<
    BookingIdOptionsLoadHint | ""
  >("");
  const [isBookingIdFilteringActive, setIsBookingIdFilteringActive] =
    useState(false);
  const bookingIdDropdownRef = useRef<HTMLDivElement>(null);
  const perPage = 10;
  const mobileLabelClass =
    "text-sm font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]";
  const mobileValueClass =
    "text-sm font-normal text-[var(--request-mobile-value-text)]";

  const bookingIdOptions = useMemo(() => {
    const options = [...apiBookingIds];
    if (prefilledBookingId) {
      options.unshift(prefilledBookingId);
    }
    return Array.from(new Set(options.filter(Boolean)));
  }, [prefilledBookingId, apiBookingIds]);
  const bookingIdSearchTerm = bookingId.trim().toLowerCase();
  const filteredBookingIdOptions = useMemo(() => {
    if (!isBookingIdFilteringActive || !bookingIdSearchTerm)
      return bookingIdOptions;
    return bookingIdOptions.filter((option) =>
      option.toLowerCase().includes(bookingIdSearchTerm)
    );
  }, [bookingIdOptions, bookingIdSearchTerm, isBookingIdFilteringActive]);

  const fetchSpecialRequests = useCallback(
    async (page: number) => {
      try {
        setIsRequestsLoading(true);
        setRequestsError("");

        const response = await listBookingRequests({
          page,
          limit: perPage,
          bookingRequestType: "NORMAL",
        });

        const startIndex = (page - 1) * perPage;
        const mappedRequests = response.data.map(
          (request: BookingRequestRow, index: number) => {
            const dateSource = request.createdAt || request.updatedAt;
            return {
              srNo: startIndex + index + 1,
              bookingId:
                request.bookingCode?.trim() ||
                request.booking?.bookingCode?.trim() ||
                String(request.bookingId ?? "").trim() ||
                "-",
              requestedDate: formatRequestedDate(dateSource),
              subject: request.bookingRequestSubject?.trim() || "-",
              message: request.bookingRequestMessage?.trim() || "-",
              status:
                request.bookingRequestStatus?.trim() ||
                BookingRequestStatus.PENDING,
              statusColor: "",
            } satisfies UpdateRequest;
          }
        );

        setRequests(mappedRequests);
        setTotalRequests(response.total);
      } catch {
        setRequests([]);
        setTotalRequests(0);
        setRequestsError("Unable to load request history right now.");
        showToast.error(
          "Unable to load requests",
          "Unable to load request history right now."
        );
      } finally {
        setIsRequestsLoading(false);
      }
    },
    [perPage]
  );

  const handleRequestSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedBookingId = bookingId.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    let hasError = false;

    if (!trimmedBookingId) {
      setBookingIdError("Booking code is required.");
      hasError = true;
    } else if (!BOOKING_ID_ALLOWED_REGEX.test(trimmedBookingId)) {
      setBookingIdError("Only #, letters and numbers are allowed.");
      hasError = true;
    } else if (trimmedBookingId.length < BOOKING_ID_MIN_LENGTH) {
      setBookingIdError(
        `Booking code must be at least ${BOOKING_ID_MIN_LENGTH} characters.`
      );
      hasError = true;
    } else if (trimmedBookingId.length > BOOKING_ID_MAX_LENGTH) {
      setBookingIdError(
        `Booking code cannot exceed ${BOOKING_ID_MAX_LENGTH} characters.`
      );
      hasError = true;
    } else {
      setBookingIdError("");
    }

    if (!trimmedSubject) {
      setSubjectError("Subject is required.");
      hasError = true;
    } else if (!SUBJECT_ALLOWED_REGEX.test(trimmedSubject)) {
      setSubjectError("Only letters, numbers and spaces are allowed.");
      hasError = true;
    } else if (trimmedSubject.length > SUBJECT_MAX_LENGTH) {
      setSubjectError(
        `Subject cannot exceed ${SUBJECT_MAX_LENGTH} characters.`
      );
      hasError = true;
    } else {
      setSubjectError("");
    }

    if (!trimmedMessage) {
      setMessageError("Message is required.");
      hasError = true;
    } else if (trimmedMessage.length > MESSAGE_MAX_LENGTH) {
      setMessageError(
        `Message cannot exceed ${MESSAGE_MAX_LENGTH} characters.`
      );
      hasError = true;
    } else {
      setMessageError("");
    }

    if (hasError) return;

    try {
      setIsSubmitting(true);

      await createGuestUpdateRequest({
        bookingCode: trimmedBookingId,
        subject: trimmedSubject,
        message: trimmedMessage,
      });

      showToast.success("Success!", "Request submitted successfully.");
      setIsModalOpen(false);
      setIsBookingIdDropdownOpen(false);
      setBookingId("");
      setSubject("");
      setMessage("");
      setBookingIdError("");
      setSubjectError("");
      setMessageError("");
      setCurrentPage(1);
      await fetchSpecialRequests(1);
    } catch (error) {
      const errorMessage =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof (error as { response?: { data?: { message?: string } } })
          .response?.data?.message === "string"
          ? (error as { response?: { data?: { message?: string } } }).response!
              .data!.message!
          : "Unable to submit request right now. Please try again.";

      showToast.error("Request Failed", errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let shouldOpenModal = false;
    let bookingCodeFromStorage = "";

    try {
      const prefillRaw = window.sessionStorage.getItem(
        SEND_UPDATE_REQUEST_PREFILL_KEY
      );
      if (prefillRaw) {
        const parsed = JSON.parse(prefillRaw) as SendUpdateRequestPrefill;
        shouldOpenModal = Boolean(parsed.openRequestModal);
        bookingCodeFromStorage =
          typeof parsed.bookingCode === "string" ? parsed.bookingCode : "";
      }
      window.sessionStorage.removeItem(SEND_UPDATE_REQUEST_PREFILL_KEY);
    } catch {
      // Ignore storage parsing/access issues and fallback to URL params.
    }

    const params = new URLSearchParams(window.location.search);
    const shouldOpenModalFromParams = params.get("openRequestModal") === "1";
    const bookingCodeFromParams =
      params.get("bookingCode") || params.get("bookingId") || "";
    const bookingCode = (bookingCodeFromStorage || bookingCodeFromParams)
      .trim()
      .replace(BOOKING_ID_CLEAN_REGEX, "")
      .slice(0, BOOKING_ID_MAX_LENGTH);

    if (bookingCode) {
      setBookingId(bookingCode);
      setPrefilledBookingId(bookingCode);
    }

    if (shouldOpenModal || shouldOpenModalFromParams) {
      setIsModalOpen(true);
      setIsBookingIdDropdownOpen(false);
    }
  }, []);

  useEffect(() => {
    fetchSpecialRequests(currentPage);
  }, [currentPage, fetchSpecialRequests]);

  const fetchBookingIdOptions = async () => {
    setIsBookingIdsLoading(true);
    setBookingIdsLoadHint("");
    try {
      const { codes, hint } = await resolveMyActiveUpcomingBookingIdOptions();
      setApiBookingIds(codes);
      setBookingIdsLoadHint(hint ?? (codes.length === 0 ? "empty" : ""));
    } catch {
      setApiBookingIds([]);
      setBookingIdsLoadHint("");
      showToast.error(
        "Unable to load bookings",
        "We could not load your booking codes. Please try again."
      );
    } finally {
      setIsBookingIdsLoading(false);
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;
    fetchBookingIdOptions();
  }, [isModalOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        bookingIdDropdownRef.current &&
        !bookingIdDropdownRef.current.contains(event.target as Node)
      ) {
        setIsBookingIdDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {!isRequestsLoading && totalRequests === 0 && !requestsError ? (
        <EmptyState
          imageSrc="/images/account/update-request.gif"
          title="No requests yet."
          subtitle="Create a request to update your booking."
          ctaText="Request Now"
          onClick={() => setIsModalOpen(true)}
        />
      ) : (
        <>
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
            {!isRequestsLoading &&
              !requestsError &&
              requests.map((request) => (
                <article
                  key={`${request.bookingId}-${request.srNo}`}
                  className="rounded-2xl border border-[var(--pale-gray)] bg-white px-4 py-3"
                >
                  <div className="flex items-center justify-between border-b border-[var(--pale-gray)] pb-2">
                    <p className={mobileLabelClass}>SR. NO.</p>
                    <p className={`${mobileValueClass} text-right`}>
                      {request.srNo}
                    </p>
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

                  <div className="mt-2 border-b border-[var(--pale-gray)] pb-2">
                    <p className={mobileLabelClass}>SUBJECT</p>
                    <p className={mobileValueClass}>{request.subject}</p>
                  </div>

                  <div className="mt-2">
                    <p className={mobileLabelClass}>MESSAGE</p>
                    <p className={mobileValueClass}>{request.message}</p>
                  </div>
                </article>
              ))}
          </div>

          <div className="hidden md:block">
            <div className="overflow-hidden rounded-md bg-white">
              <table className="w-full table-fixed border-collapse">
                <thead className="bg-[var(--light-orange-100)]">
                  <tr>
                    <th className="w-[8%] whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase text-[var(--accent-dark)]">
                      SR. NO.
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase text-[var(--accent-dark)]">
                      BOOKING ID
                    </th>
                    <th className="w-[14%] whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase text-[var(--accent-dark)]">
                      REQUESTED DATE
                    </th>
                    <th className="w-[20%] whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase text-[var(--accent-dark)]">
                      SUBJECT
                    </th>
                    <th className="w-[31%] whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase text-[var(--accent-dark)]">
                      MESSAGE
                    </th>
                    <th className="w-[15%] whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase text-[var(--accent-dark)]">
                      STATUS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {!isRequestsLoading &&
                    !requestsError &&
                    requests.map((request) => (
                      <tr
                        key={`${request.bookingId}-${request.srNo}`}
                        className="cursor-pointer border-b border-[var(--pale-gray)] transition-colors hover:bg-[var(--off-white)] focus-within:bg-[var(--off-white)]"
                        onClick={() => setSelectedRequest(request)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setSelectedRequest(request);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`View full request ${request.srNo}`}
                      >
                        <td className="whitespace-nowrap px-4 py-3 text-center text-sm font-normal text-black">
                          {request.srNo}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-center text-sm font-normal text-black">
                          {request.bookingId}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-center text-sm font-normal text-black">
                          {request.requestedDate}
                        </td>
                        <td className="overflow-hidden text-ellipsis whitespace-nowrap px-4 py-3 text-left text-sm font-normal text-black">
                          <span
                            className="block overflow-hidden text-ellipsis whitespace-nowrap"
                            title={request.subject}
                          >
                            {request.subject}
                          </span>
                        </td>
                        <td className="overflow-hidden text-ellipsis whitespace-nowrap px-4 py-3 text-left text-sm font-normal text-black">
                          <span
                            className="block overflow-hidden text-ellipsis whitespace-nowrap"
                            title={request.message}
                          >
                            {request.message}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-center text-sm font-normal text-black">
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
          </div>

          <Pagination
            page={currentPage}
            setPage={setCurrentPage}
            total={totalRequests}
            perPage={perPage}
          />
        </>
      )}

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
                <label className="mb-2 block text-base font-semibold leading-none text-[var(--brand-black)]">
                  Booking code{" "}
                  <span className="text-[var(--required-field-asterisk)]">
                    *
                  </span>
                </label>
                <div
                  ref={bookingIdDropdownRef}
                  className={careerStyles.customSelectWrapper}
                >
                  <div
                    className={careerStyles.customSelectTrigger}
                    role="combobox"
                    aria-expanded={isBookingIdDropdownOpen}
                    aria-haspopup="listbox"
                    aria-controls="booking-id-options"
                  >
                    <input
                      type="text"
                      value={bookingId}
                      disabled={isSubmitting}
                      onFocus={() => {
                        setIsBookingIdDropdownOpen(true);
                        setIsBookingIdFilteringActive(false);
                      }}
                      onChange={(event) => {
                        const cleaned = event.target.value.replace(
                          BOOKING_ID_CLEAN_REGEX,
                          ""
                        );
                        setBookingId(cleaned.slice(0, BOOKING_ID_MAX_LENGTH));
                        setIsBookingIdDropdownOpen(true);
                        setIsBookingIdFilteringActive(true);
                        if (cleaned.length === 0) {
                          setBookingIdError("Booking code is required.");
                        } else if (cleaned.length < BOOKING_ID_MIN_LENGTH) {
                          setBookingIdError(
                            `Booking code must be at least ${BOOKING_ID_MIN_LENGTH} characters.`
                          );
                        } else {
                          setBookingIdError("");
                        }
                      }}
                      placeholder="Type or select booking code"
                      className={careerStyles.customSelectInput}
                      minLength={BOOKING_ID_MIN_LENGTH}
                      maxLength={BOOKING_ID_MAX_LENGTH}
                      required
                    />
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => {
                        setIsBookingIdDropdownOpen((previous) => {
                          const next = !previous;
                          if (next) {
                            setIsBookingIdFilteringActive(false);
                          }
                          return next;
                        });
                      }}
                      className="flex h-8 w-8 items-center justify-center"
                      aria-label="Toggle booking code options"
                    >
                      <span
                        className={`${careerStyles.customSelectArrow} ${
                          isBookingIdDropdownOpen ? careerStyles.arrowOpen : ""
                        }`}
                      >
                        <Image
                          src="/images/svg/BlackArrow-dropDown.svg"
                          alt=""
                          width={10}
                          height={10}
                        />
                      </span>
                    </button>
                  </div>

                  {isBookingIdDropdownOpen && (
                    <div
                      id="booking-id-options"
                      className={careerStyles.customSelectPanel}
                      role="listbox"
                    >
                      {isBookingIdsLoading ? (
                        <div className="px-4 py-3 text-sm text-[var(--placeholder-gray)]">
                          Loading booking codes…
                        </div>
                      ) : filteredBookingIdOptions.length > 0 ? (
                        filteredBookingIdOptions.map((option) => {
                          const isSelected = bookingId === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                setBookingId(
                                  option.replace(BOOKING_ID_CLEAN_REGEX, "")
                                );
                                setIsBookingIdDropdownOpen(false);
                                setIsBookingIdFilteringActive(false);
                                setBookingIdError("");
                              }}
                              className={`${careerStyles.customSelectOption} ${
                                isSelected
                                  ? careerStyles.customSelectOptionSelected
                                  : ""
                              }`}
                              role="option"
                              aria-selected={isSelected}
                            >
                              {option}
                            </button>
                          );
                        })
                      ) : (
                        <div className="px-4 py-3 text-sm text-(--spanish-gray)">
                          {bookingIdsLoadHint === "auth"
                            ? "Sign in to load your booking codes."
                            : bookingIdsLoadHint === "empty"
                              ? "No active or upcoming bookings for your account."
                              : "No booking code found"}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {bookingIdError && (
                  <span className="mt-1 block text-xs text-red-600">
                    {bookingIdError}
                  </span>
                )}

                <label className="mb-2 mt-6 block text-base font-semibold leading-none text-[var(--brand-black)]">
                  Subject{" "}
                  <span className="text-[var(--required-field-asterisk)]">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  value={subject}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    const rawValue = event.target.value;
                    const cleaned = rawValue
                      .replace(SUBJECT_CLEAN_REGEX, "")
                      .slice(0, SUBJECT_MAX_LENGTH);
                    setSubject(cleaned);
                    if (rawValue.length > SUBJECT_MAX_LENGTH) {
                      setSubjectError(
                        `Subject cannot exceed ${SUBJECT_MAX_LENGTH} characters.`
                      );
                    } else if (cleaned.trim().length === 0) {
                      setSubjectError("Subject is required.");
                    } else {
                      setSubjectError("");
                    }
                  }}
                  placeholder="Enter the Subject for your Request"
                  className="h-[45px] w-full rounded-[10px] border border-[var(--border-light-blue)] bg-white px-4 text-sm text-[var(--brand-black)] outline-none transition-colors focus:border-[var(--brand-black)]"
                  required
                />
                <div className="mt-1 flex items-center justify-between">
                  {subjectError ? (
                    <span className="text-xs text-red-600">{subjectError}</span>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs text-(--spanish-gray)">
                    {subject.length}/{SUBJECT_MAX_LENGTH}
                  </span>
                </div>

                <label className="mb-2 mt-6 block text-base font-semibold leading-none text-[var(--brand-black)]">
                  Message{" "}
                  <span className="text-[var(--required-field-asterisk)]">
                    *
                  </span>
                </label>
                <textarea
                  value={message}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    const rawValue = event.target.value;
                    const nextValue = rawValue.slice(0, MESSAGE_MAX_LENGTH);
                    setMessage(nextValue);
                    if (rawValue.length > MESSAGE_MAX_LENGTH) {
                      setMessageError(
                        `Message cannot exceed ${MESSAGE_MAX_LENGTH} characters.`
                      );
                    } else if (nextValue.trim().length === 0) {
                      setMessageError("Message is required.");
                    } else {
                      setMessageError("");
                    }
                  }}
                  placeholder="Enter the Message for your Request"
                  className="min-h-[106px] w-full resize-none rounded-[10px] border border-[var(--border-light-blue)] bg-white px-4 py-3 text-sm text-[var(--brand-black)] outline-none transition-colors focus:border-[var(--brand-black)]"
                  required
                />
                <div className="mt-1 flex items-center justify-between">
                  {messageError ? (
                    <span className="text-xs text-red-600">{messageError}</span>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs text-(--spanish-gray)">
                    {message.length}/{MESSAGE_MAX_LENGTH}
                  </span>
                </div>

                <div className="mt-8 flex justify-center">
                  <CTAButtonV2
                    text={isSubmitting ? "Submitting..." : "Submit Request"}
                    type="submit"
                    variant="orange"
                    iconSrc="/images/svg/arrow-forward.svg"
                    className="h-[35px] pl-6 pr-1 text-xl font-semibold"
                    textClassName="text-base font-semibold"
                    iconWrapperClassName="h-8 w-8"
                    disabled={isSubmitting}
                  />
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {isMounted &&
        selectedRequest &&
        createPortal(
          <div
            className="fixed inset-0 z-[10010] flex items-center justify-center bg-black/55 px-4"
            onClick={() => setSelectedRequest(null)}
          >
            <div
              className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="border-b border-[var(--pale-gray)] bg-[var(--light-orange-100)] px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-['Syne'] text-2xl font-semibold text-[var(--brand-black)]">
                      Request Details
                    </h3>
                    <p className="mt-1 text-sm text-(--dim-gray)">
                      Booking {selectedRequest.bookingId}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex min-w-[100px] items-center justify-center rounded-full px-3 py-1 text-sm font-semibold ${getStatusClass(selectedRequest.status)}`}
                    >
                      {selectedRequest.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedRequest(null)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white"
                      aria-label="Close request details"
                    >
                      <span className="material-symbols-outlined text-2xl leading-none">
                        close
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[var(--pale-gray)] bg-white px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]">
                      Sr. No.
                    </p>
                    <p className="mt-1 text-sm text-[var(--brand-black)]">
                      {selectedRequest.srNo}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--pale-gray)] bg-white px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]">
                      Booking ID
                    </p>
                    <p className="mt-1 text-sm text-[var(--brand-black)]">
                      {selectedRequest.bookingId}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--pale-gray)] bg-white px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]">
                      Requested Date
                    </p>
                    <p className="mt-1 text-sm text-[var(--brand-black)]">
                      {selectedRequest.requestedDate}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--pale-gray)] bg-[#FFFDF9] p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]">
                    Subject
                  </p>
                  <p className="whitespace-pre-wrap break-words text-sm text-[var(--brand-black)]">
                    {selectedRequest.subject}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--pale-gray)] bg-[#FFFDF9] p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.02em] text-[var(--request-mobile-label-text)]">
                    Message
                  </p>
                  <p className="whitespace-pre-wrap break-words text-sm text-[var(--brand-black)]">
                    {selectedRequest.message}
                  </p>
                </div>
              </div>

              <div className="flex justify-end border-t border-[var(--pale-gray)] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  className="rounded-full bg-[var(--brand-orange)] px-5 py-2 text-sm font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
