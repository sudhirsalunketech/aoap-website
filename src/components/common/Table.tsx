import React from "react";
import styles from "./styles/Table.module.scss";

export interface TableColumn<T = Record<string, unknown>> {
  key: string;
  label: string;
  minWidth?: string;
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
}

interface TableProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[];
  data: T[];
}

export default function Table<T = Record<string, unknown>>({
  columns,
  data,
}: TableProps<T>) {
  const renderCellValue = (value: unknown): React.ReactNode => {
    if (value === null || value === undefined) {
      return "";
    }
    if (typeof value === "number") {
      return value;
    }
    if (typeof value === "boolean") {
      return String(value);
    }
    if (typeof value === "string") {
      return value;
    }
    // Objects/arrays should use the render prop instead
    // Return empty string as fallback for unexpected types
    return "";
  };

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeader}>
            {columns.map((column) => (
              <th
                key={column.key}
                className={styles.tableHeaderCell}
                style={{ minWidth: column.minWidth }}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const rowRecord = row as Record<string, unknown>;
            return (
              <tr key={rowIndex} className={styles.tableRow}>
                {columns.map((column) => {
                  const cellValue = rowRecord[column.key];
                  return (
                    <td
                      key={column.key}
                      className={styles.tableCell}
                      style={{ minWidth: column.minWidth }}
                    >
                      {column.render
                        ? column.render(cellValue, row, rowIndex)
                        : renderCellValue(cellValue)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
