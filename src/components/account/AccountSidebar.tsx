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
            className={`${styles.navItem} ${!item.isSubItem && item.label !== "Logout" ? styles.mainNavItem : ""}`}
          >
            {item.isSubItem ? (
              <button
                onClick={() => onItemClick(item)}
                className={`${styles.subItemButton} ${styles.subItemButtonIndented} ${
                  activeSubSection === item.label
                    ? styles.subItemButtonActive
                    : styles.subItemButtonInactive
                }`}
              >
                {item.label}
              </button>
            ) : (
              <>
                <button
                  onClick={() => onItemClick(item)}
                  className={`${styles.navButton} ${item.active ? styles.navButtonActive : styles.navButtonInactive}`}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span
                    className={`${styles.navLabel} ${item.active ? styles.navLabelActive : styles.navLabelInactive}`}
                  >
                    {item.label}
                  </span>
                  {item.subItems && item.label !== "Bookings" && (
                    <svg
                      className={`${styles.navArrow} ${expandedBookings ? styles.navArrowExpanded : ""}`}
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
                  <div className={styles.subItems}>
                    {item.subItems.map((subItem, subIndex) => (
                      <button
                        key={subIndex}
                        onClick={() => onSubItemClick(subItem)}
                        className={`${styles.subItemButton} ${
                          activeSubSection === subItem
                            ? styles.subItemButtonActive
                            : styles.subItemButtonInactive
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
            {item.label === "Your Details" && (
              <div className={styles.rewardCard}>
                <div className={styles.rewardRow}>
                  <p className={styles.rewardLabel}>Reward Level:</p>
                  <div className={styles.rewardValueContainer}>
                    <img
                      src="/images/svg/Icon.svg"
                      alt="Reward Icon"
                      className={styles.rewardIcon}
                    />

                    <span className={styles.rewardValue}>Gold</span>
                  </div>
                </div>
                <div className={styles.rewardRow}>
                  <p className={styles.rewardLabel}>Reward Points:</p>
                  <span className={styles.rewardValue}>34,900</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
