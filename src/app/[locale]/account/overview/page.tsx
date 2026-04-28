"use client";

import OverviewView from "@/components/account/OverviewView";
import { useRouter } from "next/navigation";
import styles from "../page.module.scss";

export default function AccountOverviewDetailsPage() {
  const router = useRouter();

  return (
    <div className={styles.mainContentArea}>
      <OverviewView
        onViewBookingDetails={(bookingIdentifier) =>
          router.push(`/account/booking-details/${bookingIdentifier}`)
        }
      />
    </div>
  );
}
