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
          <img src="/images/logo.png" alt="Hotel Shanmuga Bhavaan Official Logo" className={styles.footerLogo} />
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
          <h4 className={styles.columnHeading}>Contact Us</h4>
          <ul className={styles.linkList}>
            <li>
              <a href="tel:+917904479451" className={styles.link}>
                📞 +91 79044 79451
              </a>
            </li>
            <li>
              <a href="mailto:shanmugapriyaraja31@gmail.com" className={styles.link}>
                ✉ shanmugapriyaraja31@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.google.com/maps/place/Hotel+shanmuga+bhavaan/@12.985129,80.1222608,12z/data=!4m14!1m7!3m6!1s0x3a525d0033715a23:0xd140e4c1de0630b0!2sHotel+shanmuga+bhavaan!8m2!3d12.9820327!4d80.259533!16s%2Fg%2F11xydvqrqp!3m5!1s0x3a525d0033715a23:0xd140e4c1de0630b0!8m2!3d12.9820327!4d80.259533!16s%2Fg%2F11xydvqrqp?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                📍 View Location on Google Maps
              </a>
            </li>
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
        <p>
          © {year} Shanmuga Bhavaan. All rights reserved.
          {' | '}
          <Link to="/terms" style={{ color: 'inherit', textDecoration: 'none', marginLeft: '8px', transition: 'color 0.25s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#6D1F1F'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
            Terms & Conditions
          </Link>
        </p>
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
