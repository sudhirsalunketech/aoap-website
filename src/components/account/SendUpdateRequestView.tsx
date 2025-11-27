import type { UpdateRequest } from "../../types/accounts";
import styles from "./styles/SendUpdateRequestView.module.scss";

const mockRequests: UpdateRequest[] = [
  {
    srNo: 1,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "I would like to change the dates from Nov 7,...",
    status: "Submitted",
    statusColor: "bg-green-500"
  },
  {
    srNo: 2,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur...",
    status: "In Progress",
    statusColor: "bg-[#F5A039]"
  },
  {
    srNo: 3,
    bookingId: "#2145638",
    requestedDate: "04 Aug 2024",
    subject: "Date change request",
    message: "Lorem ipsum dolor sit amet consectetur...",
    status: "Completed",
    statusColor: "bg-blue-400"
  }
];

const getStatusClass = (status: string) => {
  switch (status) {
    case "Submitted":
      return styles.statusSubmitted;
    case "In Progress":
      return styles.statusInProgress;
    case "Completed":
      return styles.statusCompleted;
    default:
      return styles.statusSubmitted;
  }
};

export default function SendUpdateRequestView() {
  return (
    <div className={styles.container}>
      {/* Header with Create Button */}
      <div className={styles.header}>
        <h3 className={styles.headerTitle}>Request Status</h3>
        <button className={styles.createButton}>
          <svg className={styles.createButtonIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create New Request
        </button>
      </div>

      {/* Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.tableHeader}>
              <th className={styles.tableHeaderCell}>SR. NO.</th>
              <th className={styles.tableHeaderCell}>BOOKING ID</th>
              <th className={styles.tableHeaderCell}>REQUESTED DATE</th>
              <th className={styles.tableHeaderCell}>SUBJECT</th>
              <th className={styles.tableHeaderCell}>MESSAGE</th>
              <th className={styles.tableHeaderCell}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {mockRequests.map((request) => (
              <tr key={request.srNo} className={styles.tableRow}>
                <td className={styles.tableCell}>{request.srNo}</td>
                <td className={styles.tableCell}>{request.bookingId}</td>
                <td className={styles.tableCell}>{request.requestedDate}</td>
                <td className={styles.tableCell}>{request.subject}</td>
                <td className={styles.tableCell}>{request.message}</td>
                <td className={styles.tableCell}>
                  <span className={`${styles.statusBadge} ${getStatusClass(request.status)}`}>
                    {request.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
