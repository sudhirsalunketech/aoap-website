"use client";

import MobileAccountSidebar from "@/components/account/MobileAccountSidebar";
import { useMobile } from "@/hooks/useMobile";
import styles from "./page.module.scss";
import OverviewView from "@/components/account/OverviewView";

export default function AccountOverviewPage() {
  const isMobile = useMobile();

  return isMobile ? (
    <MobileAccountSidebar />
  ) : (
    <div className={styles.mainContentArea}>
      <OverviewView />
    </div>
  );
}
