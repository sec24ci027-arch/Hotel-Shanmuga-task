import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const year: number = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.divider}>
        <span className={styles.dividerIcon}>🪔</span>
      </div>

      <div className={styles.container}>
        {/* Brand column */}
        <div className={styles.column}>
          <h3 className={styles.brandTitle}>Shanmuga Bhavaan</h3>
          <p className={styles.brandTagline}>
            Authentic South Indian vegetarian heritage, served with tradition
            and warmth since 1978.
          </p>
        </div>

        {/* Quick links */}
        <div className={styles.column}>
          <h4 className={styles.columnHeading}>Explore</h4>
          <ul className={styles.linkList}>
            <li><Link to="/" className={styles.link}>Home</Link></li>
            <li><Link to="/heritage" className={styles.link}>Our Heritage</Link></li>
            <li><Link to="/catering" className={styles.link}>Catering</Link></li>
            <li><Link to="/visit" className={styles.link}>Visit Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.column}>
          <h4 className={styles.columnHeading}>Contact</h4>
          <ul className={styles.linkList}>
            <li className={styles.plainText}>+91 98765 43210</li>
            <li className={styles.plainText}>hello@shanmugabhavaan.com</li>
            <li className={styles.plainText}>Chennai, Tamil Nadu</li>
          </ul>
        </div>

        {/* Social */}
        <div className={styles.column}>
          <h4 className={styles.columnHeading}>Follow Us</h4>
          <div className={styles.socialRow}>
            <a href="#" className={styles.socialIcon} aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© {year} Shanmuga Bhavaan. All rights reserved.</p>
      </div>
    </footer>
  );
};

const InstagramIcon: React.FC = () => {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
};

const FacebookIcon: React.FC = () => {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M15 8h2V4h-2c-2.2 0-4 1.8-4 4v2H9v4h2v6h4v-6h2.5l0.5-4H15V8c0-0.5 0.5-1 1-1z" />
    </svg>
  );
};

const WhatsAppIcon: React.FC = () => {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20.5 3.5a10 10 0 0 0-16.9 10.6L3 21l7.1-1.9A10 10 0 1 0 20.5 3.5z" />
      <path d="M8.5 8.5c0 4 3.5 7.5 7.5 7.5" />
    </svg>
  );
};

export default Footer;
