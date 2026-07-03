import React from 'react';
import styles from './Contact.module.css';

/**
 * MapEmbed — responsive Google Maps iframe.
 * The src points to a placeholder location (Vadapalani, Chennai).
 * Replace the `src` URL with the real embed URL when available.
 */
const MapEmbed: React.FC = () => {
  return (
    <div className={styles.mapWrapper} aria-label="Location map">
      <iframe
        id="contact-map"
        title="Hotel Shanmuga Bhavaan location – Vadapalani, Chennai"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.627753259284!2d80.20956431482208!3d13.053565990802308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266d28f0a2c1f%3A0xb8a3adac74c67a8e!2sVadapalani%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
        className={styles.mapIframe}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        aria-label="Map showing Hotel Shanmuga Bhavaan location in Vadapalani, Chennai"
      />
    </div>
  );
};

export default MapEmbed;
