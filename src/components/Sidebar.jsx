import React from 'react';
import styles from '../styles/App.module.css';

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          className={styles['sidebar-overlay']}
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside className={`${styles.sidebar} ${open ? styles['sidebar-open'] : ''}`}>
        <div className={styles.brand}>
          <div className={styles['brand-mark']}>M</div>

          <div>
            <strong>MERIDIAN</strong>
            <small>COMMERCE</small>
          </div>

          <button
            className={styles['sidebar-close']}
            onClick={onClose}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className={styles['nav-heading']}>WORKSPACE</div>

        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="#dashboard" className={`${styles['nav-link']} ${styles.active}`}>
            <span>▦</span> Overview
          </a>

          <a href="#transactions" className={styles['nav-link']}>
            <span>▤</span> Transactions
          </a>
        </nav>

        <div className={styles['sidebar-bottom']}>
          <div className={styles['profile-avatar']}>MC</div>

          <div className={styles['profile-info']}>
            <strong>Meridian Commerce</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>
    </>
  );
}