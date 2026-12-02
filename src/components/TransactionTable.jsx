import React from 'react';
import SortButton from './SortButton';
import { money, formatDate } from '../utils/formatters';
import styles from '../styles/App.module.css';

export default function TransactionTable({
  transactions,
  sort,
  onSort
}) {
  if (transactions.length === 0) {
    return (
      <div className={styles['empty-state']}>
        <div className={styles['empty-icon']}>⌕</div>
        <h3>No transactions found</h3>
        <p>Try changing your search or status filter.</p>
      </div>
    );
  }

  return (
    <div className={styles['table-scroll']}>
      <table className={styles['transaction-table']}>
        <thead>
          <tr>
            <th>Transaction ID</th>

            <th>
              <SortButton
                label="Date"
                field="date"
                sort={sort}
                onSort={onSort}
              />
            </th>

            <th>Product</th>
            <th className={styles['number-cell']}>Quantity</th>
            <th className={styles['number-cell']}>Unit Price</th>

            <th className={styles['number-cell']}>
              <SortButton
                label="Total"
                field="total"
                sort={sort}
                onSort={onSort}
              />
            </th>

            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => (
            <tr key={item.id}>
              <td className={styles['transaction-id']}>{item.id}</td>
              <td>{formatDate(item.date)}</td>
              <td className={styles['product-name']}>{item.product}</td>
              <td className={styles['number-cell']}>{item.quantity}</td>
              <td className={styles['number-cell']}>
                {money(item.unitPrice)}
              </td>
              <td className={`${styles['number-cell']} ${styles['total-cell']}`}>
                {money(item.total)}
              </td>

              <td>
                <span
                  className={`${styles.status} ${
                    styles[`status-${item.status.toLowerCase()}`]
                  }`}
                >
                  <span className={styles['status-dot']} />
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}