import styles from "./styles/AccountHeader.module.scss";

interface AccountHeaderProps {
  title: string;
  subtitle?: string;
  actionButton?: React.ReactNode;
}

export default function AccountHeader({ title, subtitle, actionButton }: AccountHeaderProps) {
  return (
    <div className={styles.container}>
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
