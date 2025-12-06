import Link from "next/link";
import styles from "./styles/AccountBreadcrumb.module.scss";

export default function AccountBreadcrumb() {
  return (
    <div className={styles.container}>
      <div className={styles.inner}>
        <Link href="/" className={styles.link}>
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>Back Home</span>
          <span className={styles.separator}>/</span>
          <span className={styles.current}>My Account</span>
        </Link>
      </div>
    </div>
  );
}
