import React from 'react';

const Terms: React.FC = () => {
  return (
    <div style={{ backgroundColor: '#FAF7F2', minHeight: '80vh', padding: '6rem 8% 4rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#FFFDF8', padding: '3rem 2.5rem', borderRadius: '10px', border: '1px solid rgba(200, 154, 61, 0.15)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
        <h1 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '2.5rem', marginBottom: '1.5rem', borderBottom: '2px solid rgba(200, 154, 61, 0.2)', paddingBottom: '0.75rem' }}>
          Terms & Conditions
        </h1>
        <p style={{ fontFamily: 'Poppins, sans-serif', color: '#4A3B34', fontSize: '0.875rem', opacity: 0.7, marginBottom: '2rem' }}>
          Last Updated: July 4, 2026
        </p>

        <div style={{ fontFamily: 'Poppins, sans-serif', color: '#4A3B34', fontSize: '0.95rem', lineHeight: '1.75', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              1. Introduction
            </h2>
            <p>
              Welcome to the website of <strong>Hotel Shanmuga Bhavaan</strong>. By accessing or using this website, you agree to comply with and be bound by these Terms & Conditions. If you do not agree, please do not use our services.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              2. Intellectual Property Rights
            </h2>
            <p>
              Unless otherwise stated, Hotel Shanmuga Bhavaan owns the intellectual property rights for all material on this website, including logos, designs, texts, and images. All intellectual property rights are reserved.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              3. Reservations & Dining
            </h2>
            <p>
              While we make every effort to accommodate walk-in dining and reservations, table bookings are subject to availability. Hotel Shanmuga Bhavaan reserves the right to refuse service or cancel reservations in exceptional circumstances.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              4. Catering Bookings
            </h2>
            <p>
              All catering bookings require a deposit to confirm the date and menu. Final guest counts must be confirmed at least 7 days prior to the event. Cancellations and modifications are subject to our standard catering policies.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              5. Pure Vegetarian Commitment
            </h2>
            <p>
              We guarantee that 100% of the food prepared in our kitchens is pure vegetarian. We strictly prohibit any non-vegetarian ingredients, eggs, or animal-derived gelatins on our premises.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              6. Limitation of Liability
            </h2>
            <p>
              Hotel Shanmuga Bhavaan will not be liable for any damages arising out of or in connection with the use of this website. This is a comprehensive limitation of liability that applies to all damages of any kind.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#6D1F1F', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              7. Governing Law
            </h2>
            <p>
              These Terms & Conditions are governed by and construed in accordance with the laws of Tamil Nadu, India, and you submit to the exclusive jurisdiction of the courts in Chennai for the resolution of any disputes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
