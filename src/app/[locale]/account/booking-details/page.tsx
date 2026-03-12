"use client";

import BookingDetailsView from "@/components/account/BookingDetailsView";
import { useRouter } from "@/i18n/navigation";

export default function BookingDetailsPage() {
  const router = useRouter();

  return <BookingDetailsView onBack={() => router.push("/account")} />;
}
