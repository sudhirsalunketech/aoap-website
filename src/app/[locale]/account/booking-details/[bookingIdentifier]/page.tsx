"use client";

import BookingDetailsView from "@/components/account/BookingDetailsView";
import { useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";

export default function BookingDetailsPage() {
  const router = useRouter();
  const params = useParams<{ bookingIdentifier: string }>();
  const bookingIdentifier = params?.bookingIdentifier
    ? decodeURIComponent(params.bookingIdentifier)
    : "";

  return (
    <BookingDetailsView
      bookingIdentifier={bookingIdentifier}
      onBack={() => router.push("/account")}
    />
  );
}
