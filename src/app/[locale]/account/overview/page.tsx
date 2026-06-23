"use client";

import OverviewView from "@/components/account/OverviewView";

import styles from "@/app/[locale]/account/page.module.scss";

export default function AccountOverviewDetailsPage() {
  return (
    <div className={styles.mainContentArea}>
      <OverviewView />
    </div>
  );
}
