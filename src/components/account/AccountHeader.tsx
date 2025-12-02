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
        <div className={styles.navLinks}>
          {navLinks.map((link, index) => (
            <div key={index} className={styles.navLinkItem}>
              {link.onClick ? (
                <button onClick={link.onClick} className={styles.navLink}>
                  {link.label}
                </button>
              ) : (
                <span className={styles.navLinkText}>{link.label}</span>
              )}
              {index < navLinks.length - 1 && (
                <span className={styles.navSeparator}>/</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Header Content */}
      {actionButton ? (
        <div className={styles.headerWithAction}>
          <div className={styles.headerContent}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {actionButton}
        </div>
      ) : (
        <div className={styles.headerContent}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}
    </div>
  );
}
