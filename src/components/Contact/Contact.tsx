import React from 'react';
import styles from './Contact.module.css';
import SectionTitle from '../SectionTitle/SectionTitle';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import BusinessHours from './BusinessHours';
import SocialLinks from './SocialLinks';
import MapEmbed from './MapEmbed';

/**
 * Contact — the main orchestrating component for the Contact section.
 *
 * Layout (top to bottom):
 *  1. Hero — section title + subtitle + decorative gold divider
 *  2. Info Cards — address, phone, email, hours
 *  3. Two-column — Contact Form (left) + Business Hours sidebar (right)
 *  4. Google Map embed
 *  5. Social links
 */
const Contact: React.FC = () => {
  return (
    <main id="contact-section" className={styles.contactPage} aria-label="Contact page">

      {/* ─── 1. Hero ─── */}
      <section className={`${styles.heroSection} section`} aria-labelledby="contact-hero-heading">
        <div className="container">
          <div className={styles.heroCaption}>
            <span className={styles.heroCaptionLine} aria-hidden="true" />
            <span className="caption">Get In Touch</span>
            <span className={styles.heroCaptionLine} aria-hidden="true" />
          </div>

          <SectionTitle
            title="Visit Hotel Shanmuga Bhavaan"
            align="center"
          />

          <p className={styles.heroSubtitle} id="contact-hero-heading">
            We look forward to serving you authentic South Indian vegetarian cuisine
            in a warm and traditional atmosphere.
          </p>
        </div>
      </section>

      {/* ─── 2. Contact Info Cards ─── */}
      <section
        className={`${styles.infoSection} section`}
        aria-label="Contact information"
      >
        <div className="container">
          <ContactInfo />
        </div>
      </section>

      {/* ─── 3. Form + Business Hours ─── */}
      <section
        className={`${styles.formSection} section`}
        aria-label="Contact form and business hours"
      >
        <div className="container">
          <div className={styles.formLayout}>

            {/* Left — Contact Form */}
            <div className={styles.formColumn}>
              <div className={styles.formCard}>
                <div className={styles.formCardHeader}>
                  <SectionTitle
                    title="Send Us a Message"
                    subtitle="We'd love to hear from you"
                    align="left"
                  />
                </div>
                <ContactForm />
              </div>
            </div>

            {/* Right — Sidebar */}
            <aside className={styles.sidebarColumn} aria-label="Sidebar">
              <BusinessHours />
              <SocialLinks />
            </aside>
          </div>
        </div>
      </section>

      {/* ─── 4. Map ─── */}
      <section
        className={`${styles.mapSection} section`}
        aria-label="Find us on the map"
      >
        <div className="container">
          <SectionTitle
            title="Find Us"
            subtitle="Our Location"
            align="center"
          />
          <MapEmbed />
        </div>
      </section>

    </main>
  );
};

export default Contact;
