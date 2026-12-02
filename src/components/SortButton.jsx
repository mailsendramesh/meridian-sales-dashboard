import React from 'react';
import styles from '../styles/App.module.css';

export default function SortButton({ label, field, sort, onSort }) {
  const active = sort.field === field;
  const direction = active ? sort.direction : null;

  return (
    <button
      className={styles['sort-button']}
      onClick={() => onSort(field)}
      aria-label={`Sort by ${label}`}
      aria-sort={
        !active
          ? 'none'
          : direction === 'asc'
            ? 'ascending'
            : 'descending'
      }
    >
      {label}

      <span className={styles['sort-indicator']}>
        {active ? (direction === 'asc' ? '↑' : '↓') : '↕'}
      </span>
    </button>
  );
}