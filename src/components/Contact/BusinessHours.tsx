import React from 'react';
import styles from './Contact.module.css';

/**
 * BusinessHours — elegant card showing weekly operating hours.
 * The "Open Daily" badge uses the Antique Gold accent.
 */
const BusinessHours: React.FC = () => {
  const hours: { day: string; time: string; highlight?: boolean }[] = [
    { day: 'Monday – Friday', time: '7:00 AM – 10:00 PM' },
    { day: 'Saturday', time: '7:00 AM – 10:30 PM', highlight: true },
    { day: 'Sunday', time: '7:00 AM – 10:30 PM', highlight: true },
  ];

  return (
    <article className={styles.hoursCard} aria-label="Business hours">
      {/* Header */}
      <div className={styles.hoursHeader}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.hoursIcon}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <h3 className={styles.hoursTitle}>Business Hours</h3>
      </div>

      {/* Open-daily badge */}
      <div className={styles.openBadge} aria-label="Open daily">
        <span className={styles.openDot} aria-hidden="true" />
        <span className={styles.openText}>Open Daily</span>
      </div>

      {/* Divider */}
      <div className={styles.hoursDivider} aria-hidden="true" />

      {/* Hours list */}
      <ul className={styles.hoursList} aria-label="Weekly schedule">
        {hours.map(({ day, time, highlight }) => (
          <li
            key={day}
            className={`${styles.hoursRow} ${highlight ? styles.hoursRowHighlight : ''}`}
          >
            <span className={styles.hoursDay}>{day}</span>
            <span className={styles.hoursTime}>{time}</span>
          </li>
        ))}
      </ul>

      {/* Footer note */}
      <p className={styles.hoursNote}>
        Last order taken 30 minutes before closing.
      </p>
    </article>
  );
};

export default BusinessHours;
