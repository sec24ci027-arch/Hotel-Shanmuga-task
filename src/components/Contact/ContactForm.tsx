import React from 'react';
import styles from './Contact.module.css';
import Button from '../Button/Button';

/**
 * ContactForm — a static, accessible contact form with styled inputs.
 * No backend integration required; the submit handler is a placeholder.
 */
const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Static form — no backend integration required
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
    >
      {/* Row: Full Name + Email */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="contact-full-name" className={styles.formLabel}>
            Full Name
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            className={styles.formInput}
            placeholder="Your full name"
            autoComplete="name"
            aria-required="true"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-email" className={styles.formLabel}>
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className={styles.formInput}
            placeholder="you@example.com"
            autoComplete="email"
            aria-required="true"
          />
        </div>
      </div>

      {/* Row: Phone + Subject */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="contact-phone" className={styles.formLabel}>
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            className={styles.formInput}
            placeholder="+91 98765 43210"
            autoComplete="tel"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-subject" className={styles.formLabel}>
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            className={styles.formInput}
            placeholder="Reservation / General inquiry…"
          />
        </div>
      </div>

      {/* Message */}
      <div className={styles.formGroup}>
        <label htmlFor="contact-message" className={styles.formLabel}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          className={`${styles.formInput} ${styles.formTextarea}`}
          placeholder="Tell us how we can help…"
          aria-required="true"
        />
      </div>

      {/* Submit */}
      <div className={styles.formFooter}>
        <Button type="submit" variant="primary" id="contact-submit-btn">
          Send Message
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="16"
            height="16"
            aria-hidden="true"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </Button>

        <p className={styles.formNote}>
          We typically respond within one business day.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
