"use client";

import AccountHeader from "@/components/account/AccountHeader";
import ActiveBookingCard from "@/components/account/ActiveBookingCard";
import EmptyState from "@/components/account/EmptyState";
import LoadingSpinner from "@/components/common/LoadingSpinner";

import { useActiveBookings } from "@/hooks/useActiveBookings";

import styles from "./styles/ActiveBookingsView.module.scss";

interface ActiveBookingsViewProps {
  type?: "active" | "past";
  onViewBookingDetails?: (bookingIdentifier: string) => void;
}

export default function ActiveBookingsView({
  type = "active",
  onViewBookingDetails,
}: ActiveBookingsViewProps) {
  const { bookings, upcomingBookings, loading } = useActiveBookings(type);

  if (loading) {
    return (
      <LoadingSpinner
        message={`Loading ${type === "active" ? "active" : "past"} bookings...`}
      />
    );
  }

  // ✅ EMPTY STATE FULL SCREEN (NO OTHER UI)
  // Upcoming bookings only show when there is at least one active booking.
  if (bookings.length === 0) {
    return (
      <EmptyState
        imageSrc="/images/account/Booking.gif"
        title="You haven’t planned your trip yet."
        subtitle="Once you make a booking, it will appear here in your account."
        ctaText="Book Now"
        onClick={() => {
          window.location.href = "/";
        }}
      />
    );
  }

  const sections =
    type === "active"
      ? [
          { title: "Active Bookings", items: bookings },
          ...(bookings.length > 0
            ? [{ title: "Upcoming Bookings", items: upcomingBookings }]
            : []),
        ].filter((section) => section.items.length > 0)
      : [{ title: "Past Bookings", items: bookings }];

  return (
    <div className={styles.container}>
      {sections.map((section) => (
        <section key={section.title}>
          {section.title === "Upcoming Bookings" && (
            <AccountHeader title={section.title} />
          )}
          <div className={styles.sectionList}>
            {section.items.map((booking) => (
              <ActiveBookingCard
                key={booking.id}
                booking={booking}
                onViewBookingDetails={onViewBookingDetails}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
