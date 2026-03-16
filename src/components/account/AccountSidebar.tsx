"use client";

import type { NavItem } from "../../types/account";
import styles from "./styles/AccountSidebar.module.scss";

interface AccountSidebarProps {
  navItems: NavItem[];
  expandedBookings: boolean;
  activeSubSection: string | null;
  onItemClick: (item: NavItem) => void;
  onSubItemClick: (subItem: string) => void;
}

export default function AccountSidebar({
  navItems,
  expandedBookings,
  activeSubSection,
  onItemClick,
  onSubItemClick,
}: AccountSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {navItems.map((item, index) => (
          <div
            key={index}
            className={`${styles["nav-item"]} ${!item.isSubItem && item.label !== "Logout" ? styles["main-nav-item"] : ""}`}
          >
            {item.isSubItem ? (
              <button
                onClick={() => onItemClick(item)}
                className={`${styles["sub-item-button"]} ${styles["sub-item-button-indented"]} ${
                  activeSubSection === item.label
                    ? styles["sub-item-button-active"]
                    : styles["sub-item-button-inactive"]
                }`}
              >
                {item.label}
              </button>
            ) : (
              <>
                <button
                  onClick={() => onItemClick(item)}
                  className={`${styles["nav-button"]} ${item.active ? styles["nav-button-active"] : styles["nav-button-inactive"]}`}
                >
                  <span className={styles["nav-icon"]}>{item.icon}</span>
                  <span
                    className={`${styles["nav-label"]} ${item.active ? styles["nav-label-active"] : styles["nav-label-inactive"]}`}
                  >
                    {item.label}
                  </span>
                  {item.subItems && item.label !== "Bookings" && (
                    <svg
                      className={`${styles["nav-arrow"]} ${expandedBookings ? styles["nav-arrow-expanded"] : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </button>
                {item.subItems && expandedBookings && (
                  <div className={styles["sub-items"]}>
                    {item.subItems.map((subItem, subIndex) => (
                      <button
                        key={subIndex}
                        onClick={() => onSubItemClick(subItem)}
                        className={`${styles["sub-item-button"]} ${
                          activeSubSection === subItem
                            ? styles["sub-item-button-active"]
                            : styles["sub-item-button-inactive"]
                        }`}
                      >
                        {subItem}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Your Details Info - Show under Your Details item */}
            {/* {item.label === "Your Details" && (
              <div className={styles["reward-card"]}>
                <div className={styles["reward-row"]}>
                  <p className={styles["reward-label"]}>Reward Level:</p>
                  <div className={styles["reward-value-container"]}>
                    <img
                      src="/images/svg/Icon.svg"
                      alt="Reward Icon"
                      className={styles["reward-icon"]}
                    />

                    <span className={styles["reward-value"]}>Gold</span>
                  </div>
                </div>
                <div className={styles["reward-row"]}>
                  <p className={styles["reward-label"]}>Reward Points:</p>
                  <span className={styles["reward-value"]}>34,900</span>
                </div>
              </div>
            )} */}
          </div>
        ))}
      </nav>
    </aside>
  );
}
