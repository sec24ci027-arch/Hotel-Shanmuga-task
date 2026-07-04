import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Catering.module.css';

interface EventCardItem {
  image: string;
  title: string;
  description: string;
}

const EVENTS_DATA: EventCardItem[] = [
  {
    image: '/images/catering/wedding.png',
    title: 'Wedding Catering',
    description: 'Authentic vegetarian wedding feasts served traditionally on banana leaves with premium hospitality.',
  },
  {
    image: '/images/catering/corporate.png',
    title: 'Corporate Events',
    description: 'Professional catering for office meetings, conferences, seminars, and corporate celebrations.',
  },
  {
    image: '/images/catering/birthday.png',
    title: 'Birthday Parties',
    description: 'Celebrate birthdays with delicious vegetarian cuisine and customized catering packages.',
  },
  {
    image: '/images/catering/housewarming.png',
    title: 'Housewarming Functions',
    description: 'Traditional catering for Griha Pravesham and religious ceremonies with authentic South Indian meals.',
  },
  {
    image: '/images/catering/religious.png',
    title: 'Religious Functions',
    description: 'Pure vegetarian catering for poojas, temple events, annadhanam, and spiritual gatherings.',
  },
  {
    image: '/images/catering/family.png',
    title: 'Family Celebrations',
    description: 'Perfect catering for anniversaries, reunions, naming ceremonies, and family get-togethers.',
  },
];

const Catering: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.cateringPage}>
      {/* ─── Hero Section ─── */}
      <section className={styles.heroSection} aria-labelledby="catering-hero-title">
        <div className="container">
          <div className={styles.heroCaption}>
            <span className={styles.heroCaptionLine} />
            <span className="caption">Premium Catering</span>
            <span className={styles.heroCaptionLine} />
          </div>
          <h1 className={styles.sectionTitle} id="catering-hero-title">
            Traditional Catering Services
          </h1>
          <p className={styles.heroSubtitle}>
            Bring the authentic flavors of Tamil heritage and hospitality to your special occasions.
            We specialize in pure vegetarian catering crafted with love, purity, and sacred recipes.
          </p>
        </div>
      </section>

      {/* ─── Our Catering Services ─── */}
      <section className={styles.servicesSection} aria-label="Our catering services">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Signature Catering Styles</h2>
            <p className={styles.sectionSubtitle}>
              From formal sit-down traditional leaf service to modern buffet presentations,
              we design customized dining styles to match the flow and theme of your event.
            </p>
          </div>

          <div className={styles.servicesList}>
            <div className={styles.serviceIntroCard}>
              <div className={styles.serviceIconBubble}>🍃</div>
              <h3 className={styles.serviceIntroTitle}>Traditional Leaf Service</h3>
              <p className={styles.serviceIntroDesc}>
                Experience the authentic charm of a full-course South Indian meal served on fresh
                banana leaves in rows, honoring age-old serving rituals and warm, respectful hospitality.
              </p>
            </div>

            <div className={styles.serviceIntroCard}>
              <div className={styles.serviceIconBubble}>🍽️</div>
              <h3 className={styles.serviceIntroTitle}>Premium Buffet Layout</h3>
              <p className={styles.serviceIntroDesc}>
                A modern presentation featuring high-quality copper and brass chaffing dishes, offering
                guests a convenient way to sample a wide array of vegetarian delicacies.
              </p>
            </div>

            <div className={styles.serviceIntroCard}>
              <div className={styles.serviceIconBubble}>📋</div>
              <h3 className={styles.serviceIntroTitle}>Customized Menu Curation</h3>
              <p className={styles.serviceIntroDesc}>
                Our culinary team works with you to design a personalized menu featuring breakfast
                delicacies, lunch feasts, evening snacks, signature desserts, and filter coffee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Events We Cater For ─── */}
      <section className={styles.eventsSection} aria-labelledby="events-section-title">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle} id="events-section-title">
              Perfect for Every Occasion
            </h2>
            <p className={styles.sectionSubtitle}>
              Whether it's a family celebration, corporate gathering, or a grand wedding, Hotel Shanmuga Bhavaan
              brings authentic South Indian vegetarian cuisine to every event with exceptional hospitality and traditional flavors.
            </p>
          </div>

          <div className={styles.cardsGrid}>
            {EVENTS_DATA.map((event, index) => (
              <div key={index} className={styles.eventCard}>
                <div className={styles.cardImageWrapper}>
                  <img src={event.image} alt={event.title} className={styles.cardImage} />
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{event.title}</h3>
                  <p className={styles.cardDescription}>{event.description}</p>
                  <button
                    onClick={() => navigate('/contact')}
                    className={styles.cardButton}
                    aria-label={`Enquire about ${event.title}`}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Choose Our Catering ─── */}
      <section className={styles.whyChooseSection} aria-label="Why choose our catering">
        <div className="container">
          <div className={styles.whyChooseGrid}>
            <div className={styles.whyChooseContent}>
              <h2 className={styles.whyChooseTitle}>Why Choose Shanmuga Bhavaan?</h2>
              <p className={styles.whyChooseText}>
                We believe that food is a divine blessing. That is why our team prepares every catering meal
                with the utmost culinary hygiene, fresh ingredients, and complete vegetarian integrity.
              </p>
              <ul className={styles.featuresList}>
                <li className={styles.featureItem}>
                  <div className={styles.featureCheck}>✓</div>
                  <p className={styles.featureText}><strong>100% Pure Vegetarian:</strong> Absolutely no eggs, gelatins, or animal extracts are permitted in our kitchen.</p>
                </li>
                <li className={styles.featureItem}>
                  <div className={styles.featureCheck}>✓</div>
                  <p className={styles.featureText}><strong>Premium Ingredients:</strong> We use top-tier spices, stone-pressed oils, and farm-fresh produce sourced daily.</p>
                </li>
                <li className={styles.featureItem}>
                  <div className={styles.featureCheck}>✓</div>
                  <p className={styles.featureText}><strong>Hospitable Service Staff:</strong> Our service team is well-trained in traditional hospitality rituals to delight your guests.</p>
                </li>
                <li className={styles.featureItem}>
                  <div className={styles.featureCheck}>✓</div>
                  <p className={styles.featureText}><strong>Flexible Capacity:</strong> We easily cater to small gatherings of 30 guests up to grand events of 1,000+ guests.</p>
                </li>
              </ul>
            </div>
            <div className={styles.whyChooseImageWrapper}>
              <img src="/images/hero_heritage.png" alt="Traditional Dining Hall" className={styles.whyChooseImage} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Planning an Event CTA ─── */}
      <section className={styles.ctaSection} aria-labelledby="cta-section-title">
        <div className="container">
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle} id="cta-section-title">Planning an Event?</h2>
            <p className={styles.ctaText}>
              Let Hotel Shanmuga Bhavaan make your celebration memorable with authentic South Indian
              vegetarian catering and warm hospitality.
            </p>
            <div className={styles.ctaButtons}>
              <button onClick={() => navigate('/contact')} className={styles.primaryButton}>
                Book Catering
              </button>
              <a href="tel:+917904479451" className={styles.secondaryButton}>
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catering;
