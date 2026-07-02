import React from 'react';
import styles from './Home.module.css';
import { Button } from '../components';

const Home: React.FC = () => {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.overlay} />
      
      <div className={styles.heroContent}>
        {/* Decorative divider/badge */}
        <div className={styles.subBadge}>
          <span className={styles.subLine} />
          <span className={styles.subtitle}>AUTHENTIC SOUTH INDIAN VEGETARIAN RESTAURANT</span>
          <span className={styles.subLine} />
        </div>

        {/* Title */}
        <h1 className={styles.mainTitle}>
          EXPERIENCE THE <br />
          <span className={styles.highlightText}>TASTE OF TRADITION</span>
        </h1>

        {/* Description */}
        <p className={styles.description}>
          Indulge in our time-honored vegetarian delicacies, crafted with culinary purity, 
          sacred family recipes, and the authentic taste of South India's premium heritage.
        </p>

        {/* Action Buttons */}
        <div className={styles.buttonGroup}>
          <Button variant="primary" className={styles.btnPrimary}>
            <svg
              className={styles.buttonIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2c5.523 0 10 4.477 10 10S17.523 22 12 22 2 17.523 2 12 6.477 2 12 2z" strokeWidth="1" strokeDasharray="1 1" opacity="0.3" />
              <path d="M12 8v8M8 12h8" />
            </svg>
            <span>VIEW MENU</span>
          </Button>
          
          <Button variant="secondary" className={styles.btnSecondary}>
            <span>CONTACT US</span>
            <svg
              className={styles.buttonIconRight}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>SCROLL</span>
        <div className={styles.mouseIcon}>
          <div className={styles.wheel} />
        </div>
        <svg
          className={styles.scrollArrow}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};

export default Home;
