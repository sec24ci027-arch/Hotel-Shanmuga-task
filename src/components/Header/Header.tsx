import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? styles.active : '';
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo Section */}
        <Link to="/" className={styles.logoContainer}>
          <svg
            className={styles.logoIcon}
            viewBox="0 0 100 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Traditional Temple Gopuram Path */}
            <path d="M 50 10 L 47 18 L 53 18 Z" /> {/* Top Kalasam */}
            <path d="M 45 18 L 55 18 M 48 18 L 48 24 L 52 24 L 52 18" />
            
            {/* Tier 1 */}
            <path d="M 38 24 L 62 24 M 40 24 L 40 40 L 60 40 L 60 24" />
            <path d="M 45 40 L 45 24 M 50 40 L 50 24 M 55 40 L 55 24" strokeWidth="2.5" />
            
            {/* Tier 2 */}
            <path d="M 28 40 L 72 40 M 32 40 L 32 60 L 68 60 L 68 40" />
            <path d="M 38 60 L 38 40 M 44 60 L 44 40 M 50 60 L 50 40 M 56 60 L 56 40 M 62 60 L 62 40" strokeWidth="2.5" />

            {/* Tier 3 */}
            <path d="M 18 60 L 82 60 M 22 60 L 22 85 L 78 85 L 78 60" />
            <path d="M 28 85 L 28 60 M 36 85 L 36 60 M 44 85 L 44 60 M 50 85 L 50 60 M 56 85 L 56 60 M 64 85 L 64 60 M 72 85 L 72 60" strokeWidth="2.5" />

            {/* Base Gate */}
            <path d="M 8 85 L 92 85 M 12 85 L 12 110 L 88 110 L 88 85" />
            <path d="M 40 110 L 40 95 C 40 90, 60 90, 60 95 L 60 110" fill="currentColor" opacity="0.15" />
            <path d="M 40 110 L 40 95 C 40 90, 60 90, 60 95 L 60 110" />
          </svg>
          <div className={styles.logoTextContainer}>
            <span className={styles.brandName}>SHANMUGA BHAVAAN</span>
            <span className={styles.tagline}>— SINCE 1979 —</span>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className={styles.navMenu}>
          <Link to="/" className={`${styles.navLink} ${isActive('/')}`}>
            HOME
          </Link>
          <Link to="/about" className={`${styles.navLink} ${isActive('/about')}`}>
            ABOUT US
          </Link>
          <Link to="/contact" className={`${styles.navLink} ${isActive('/contact')}`}>
            VISIT US
          </Link>
        </nav>

        {/* Order CTA */}
        <Link to="/menu" className={styles.ctaButton}>
          <svg
            className={styles.ctaIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Stylized Lotus Flower */}
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" strokeWidth="1" strokeDasharray="2 2" opacity="0.3" />
            <path d="M12 7c-1.5 2.5-3 3-5 3.5 3 1.5 4 4 5 6 1-2 2-4.5 5-6-2-.5-3.5-1-5-3.5z" fill="currentColor" opacity="0.2" />
            <path d="M12 7c-1.5 2.5-3 3-5 3.5 3 1.5 4 4 5 6 1-2 2-4.5 5-6-2-.5-3.5-1-5-3.5z" />
            <path d="M12 11c-1 1-2 1-3.5 1 2 1 2 2.5 3.5 3.5 1.5-1 1.5-2.5 3.5-3.5-1.5 0-2.5 0-3.5-1z" />
          </svg>
          <span>ORDER NOW</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
