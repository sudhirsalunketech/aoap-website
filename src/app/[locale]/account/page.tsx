"use client";

import MobileAccountSidebar from "@/components/account/MobileAccountSidebar";
// import styles from "./page.module.scss";
// import OverviewView from "@/components/account/OverviewView";
// import { useRouter } from "next/navigation";

export default function AccountOverviewPage() {
  // const router = useRouter();

  return (
    <MobileAccountSidebar />
    //  <div className={styles.mainContentArea}>
    //     <OverviewView
    //       onViewBookingDetails={(bookingIdentifier) =>
    //         router.push(`/account/booking-details/${bookingIdentifier}`)
    //       }
    // />
    // </div>
  );
}
