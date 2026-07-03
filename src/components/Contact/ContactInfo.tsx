import React from 'react';
import styles from './Contact.module.css';

/**
 * ContactInfoItem — shape of a single info card entry
 */
interface ContactInfoItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  lines: string[];
  href?: string;
  hrefLabel?: string;
}

/**
 * ContactInfo — displays a responsive grid of contact-detail cards.
 * Each card uses outline SVG icons in the heritage maroon / antique gold palette.
 */
const ContactInfo: React.FC = () => {
  const items: ContactInfoItem[] = [
    {
      id: 'address',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={styles.infoIcon}
        >
          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: 'Our Address',
      lines: [
        '42, Shanmuga Nagar, Vadapalani',
        'Chennai – 600 026',
        'Tamil Nadu, India',
      ],
    },
    {
      id: 'phone',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={styles.infoIcon}
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      label: 'Phone & Reservations',
      lines: ['+91 44 2374 5678', '+91 98400 12345'],
      href: 'tel:+914423745678',
      hrefLabel: 'Call us',
    },
    {
      id: 'email',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={styles.infoIcon}
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      label: 'Email Us',
      lines: ['info@shanmugabhavaan.com', 'reservations@shanmugabhavaan.com'],
      href: 'mailto:info@shanmugabhavaan.com',
      hrefLabel: 'Send email',
    },
    {
      id: 'hours',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={styles.infoIcon}
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      label: 'Hours of Operation',
      lines: ['Mon – Fri: 7:00 AM – 10:00 PM', 'Sat – Sun: 7:00 AM – 10:30 PM'],
    },
  ];

  return (
    <div className={styles.infoGrid} role="list" aria-label="Contact information">
      {items.map((item) => (
        <article key={item.id} className={styles.infoCard} role="listitem">
          {/* Icon bubble */}
          <div className={styles.iconBubble} aria-hidden="true">
            {item.icon}
          </div>

          {/* Card content */}
          <div className={styles.infoContent}>
            <h3 className={styles.infoLabel}>{item.label}</h3>
            {item.lines.map((line) => (
              <p key={line} className={styles.infoLine}>
                {line}
              </p>
            ))}
            {item.href && (
              <a
                href={item.href}
                className={styles.infoLink}
                aria-label={item.hrefLabel}
              >
                {item.hrefLabel}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="12"
                  height="12"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};

export default ContactInfo;
