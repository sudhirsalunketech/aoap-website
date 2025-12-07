import styles from "./styles/AccountHeader.module.scss";

export interface NavLink {
  label: string;
  onClick?: () => void;
}

interface AccountHeaderProps {
  title: string;
  subtitle?: string;
  actionButton?: React.ReactNode;
  navLinks?: NavLink[];
}

export default function AccountHeader({
  title,
  subtitle,
  actionButton,
  navLinks,
}: AccountHeaderProps) {
  return (
    <div className={styles.container}>
      {/* Navigation Links */}
      {navLinks && navLinks.length > 0 && (
        <div className={styles["nav-links"]}>
          {navLinks.map((link, index) => (
            <div key={index} className={styles["nav-link-item"]}>
              {link.onClick ? (
                <button onClick={link.onClick} className={styles["nav-link"]}>
                  {link.label}
                </button>
              ) : (
                <span className={styles["nav-link-text"]}>{link.label}</span>
              )}
              {index < navLinks.length - 1 && (
                <span className={styles["nav-separator"]}>/</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Header Content */}
      {actionButton ? (
        <div className={styles["header-with-action"]}>
          <div className={styles["header-content"]}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {actionButton}
        </div>
      ) : (
        <div className={styles["header-content"]}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}
    </div>
  );
}
