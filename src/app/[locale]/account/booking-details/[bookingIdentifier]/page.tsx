"use client";

import { useParams, useSearchParams } from "next/navigation";

import BookingDetailsView from "@/components/account/BookingDetailsView";

import { useRouter } from "@/i18n/navigation";

const getBackRoute = (from: string | null) => {
  switch (from) {
    case "active":
      return "/account/active-bookings";
    case "past":
      return "/account/past-bookings";
    default:
      return "/account";
  }
};

export default function BookingDetailsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams<{ bookingIdentifier: string }>();
  const bookingIdentifier = params?.bookingIdentifier
    ? decodeURIComponent(params.bookingIdentifier)
    : "";
  const from = searchParams.get("from");

  return (
    <BookingDetailsView
      bookingIdentifier={bookingIdentifier}
      type={from === "past" ? "past" : "active"}
      onBack={() => router.push(getBackRoute(from))}
    />
  );
}
