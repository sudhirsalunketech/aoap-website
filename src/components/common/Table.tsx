import React from "react";
import styles from "./styles/Table.module.scss";

export interface TableColumn<T = Record<string, unknown>> {
  key: string;
  label: string;
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
}

interface TableProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor?: (row: T, index: number) => string | number;
}

export default function Table<T = Record<string, unknown>>({
  columns,
  data,
  keyExtractor,
}: TableProps<T>) {
  const getRowKey = (row: T, index: number): string | number => {
    if (keyExtractor) {
      return keyExtractor(row, index);
    }
    // Try to find a common key like 'id' or 'srNo'
    const rowRecord = row as Record<string, unknown>;
    if (row && typeof row === "object" && "id" in row) {
      return rowRecord.id as string | number;
    }
    if (row && typeof row === "object" && "srNo" in row) {
      return rowRecord.srNo as string | number;
    }
    return index;
  };

  const renderCellValue = (value: unknown): React.ReactNode => {
    if (value === null || value === undefined) {
      return "";
    }
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      return String(value);
    }
    // For objects, arrays, or other types, try to render as ReactNode
    return value as React.ReactNode;
  };

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeader}>
            {columns.map((column) => (
              <th key={column.key} className={styles.tableHeaderCell}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const rowRecord = row as Record<string, unknown>;
            return (
              <tr key={getRowKey(row, rowIndex)} className={styles.tableRow}>
                {columns.map((column) => {
                  const cellValue = rowRecord[column.key];
                  return (
                    <td key={column.key} className={styles.tableCell}>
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
