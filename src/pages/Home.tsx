import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';
import { Button } from '../components';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleScrollDown = () => {
    const welcome = document.getElementById('welcome');
    if (welcome) {
      welcome.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ─── Hero Section ─── */}
      <div className={styles.heroContainer}>
        <div className={styles.overlay} />

        <div className={styles.heroContent}>
          <div className={styles.subBadge}>
            <span className={styles.subLine} />
            <span className={styles.subtitle}>AUTHENTIC SOUTH INDIAN VEGETARIAN RESTAURANT</span>
            <span className={styles.subLine} />
          </div>

          <h1 className={styles.mainTitle}>
            EXPERIENCE THE <br />
            <span className={styles.highlightText}>TASTE OF TRADITION</span>
          </h1>

          <p className={styles.description}>
            Indulge in our time-honored vegetarian delicacies, crafted with culinary purity,
            sacred family recipes, and the authentic taste of South India's premium heritage.
          </p>

          <div className={styles.buttonGroup}>
            <Button variant="primary" className={styles.btnPrimary} onClick={() => navigate('/menu')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                <rect x="9" y="3" width="6" height="4" rx="1" />
                <line x1="9" y1="12" x2="15" y2="12" />
                <line x1="9" y1="16" x2="13" y2="16" />
              </svg>
              <span>VIEW MENU</span>
            </Button>

            <Button variant="secondary" className={styles.btnSecondary} onClick={() => navigate('/contact')}>
              <span>CONTACT US</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button className={styles.scrollIndicator} onClick={handleScrollDown} aria-label="Scroll down">
          <span className={styles.scrollText}>SCROLL</span>
          <div className={styles.mouseIcon}>
            <div className={styles.wheel} />
          </div>
          <svg className={styles.scrollArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* ─── Welcome Section ─── */}
      <section className={styles.welcomeSection} id="welcome">

        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Welcome to Shanmuga Bhavaan</h2>
          <p className={styles.sectionSubtitle}>
            Good food. Warm hearts. A table always set for you.
          </p>
        </div>

        <div className={styles.cardsGrid}>

          {/* Card 1 — Our Kitchen */}
          <div className={styles.card}>
            <div className={styles.cardEyebrow}>
              <span className={styles.eyebrowDash} />
              <span className={styles.eyebrowLabel}>OUR KITCHEN</span>
            </div>
            <h3 className={styles.cardHeading}>Good Food. Warm Hearts.</h3>
            <p className={styles.cardText}>
              Step into Shanmuga Bhavaan and feel at home. Our kitchen fills the air
              with the fragrance of golden ghee, freshly ground spices, and pure
              love — crafted to bring comfort and joy with every bite.
            </p>
            <p className={styles.cardText}>
              Savour our golden, layered Parotta — soft, flaky, and irresistible —
              paired with rich, flavourful kolambu that warms the soul. From fluffy
              idli and crispy vada to hearty Pongal, tangy rasam rice, and sweet,
              creamy payasam — every plate is made fresh, made pure, and crafted
              to bring a smile to your face.
            </p>
            <div className={styles.cardActions}>
              <Button variant="primary" onClick={() => navigate('/menu')}>
                EXPLORE MENU
              </Button>
              <Button variant="tertiary" onClick={() => navigate('/contact')}>
                Plan a Visit
              </Button>
            </div>
          </div>

          {/* Card 2 — Our Promise */}
          <div className={`${styles.card} ${styles.cardAccent}`}>
            <div className={styles.cardEyebrow}>
              <span className={styles.eyebrowDash} />
              <span className={styles.eyebrowLabel}>OUR PROMISE</span>
            </div>
            <h3 className={styles.cardHeading}>Pure. Wholesome. Always Fresh.</h3>
            <ul className={styles.promiseList}>
              {[
                '100% pure vegetarian — never frozen, always fresh',
                'Premium ingredients sourced with care, every single day',
                'A calm, welcoming space perfect for every occasion',
                'Dishes that nourish both your body and your spirit',
                'Rooted in Tamil culinary tradition with heartfelt service',
                'Every visit leaves you fuller, happier, and wanting more',
                'A place where good taste meets genuine care — always',
                'Your satisfaction is the secret ingredient in every dish',
              ].map((text) => (
                <li key={text} className={styles.promiseItem}>
                  <span className={styles.promiseDot} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
    </>
  );
};

export default Home;
