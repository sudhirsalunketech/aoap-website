"use client";

import styles from "./styles/LogoutView.module.scss";

export default function LogoutView() {
  const handleLogout = () => {
    // TODO: Implement logout functionality
    console.log("Logging out...");
    // You can add your logout logic here, e.g., clear tokens, redirect, etc.
  };

  return (
    <div className={styles.container}>
      {/* Question */}
      <div className={styles["question-container"]}>
        <p className={styles.question}>Are you sure you want to Logout?</p>
      </div>

      {/* Logout Button */}
      <button onClick={handleLogout} className={styles["logout-button"]}>
        Logout
        <div className={styles["icon-container"]}>
          <svg
            className={styles.icon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </div>
      </button>
    </div>
  );
}
