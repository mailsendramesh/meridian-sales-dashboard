import React from 'react';
import styles from '../styles/App.module.css';

export default function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  color
}) {
  return (
    <article className={styles['summary-card']}>
      <div className={styles['summary-card-top']}>
        <span className={`${styles['summary-icon']} ${styles[color]}`}>
          {icon}
        </span>
        <span className={styles['summary-label']}>{title}</span>
      </div>

      <div className={styles['summary-value']}>{value}</div>
      <div className={styles['summary-subtitle']}>{subtitle}</div>
    </article>
  );
}