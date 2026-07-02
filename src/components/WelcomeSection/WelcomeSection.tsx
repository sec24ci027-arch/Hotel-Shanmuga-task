import React from 'react';
import styles from './WelcomeSection.module.css';
import { Button } from '../Button/Button';

export const WelcomeSection: React.FC = () => {
    return (
        <section className={styles.welcomeContainer}>
            <div className={styles.contentWrapper}>

                {/* Left Column */}
                <div className={styles.leftColumn}>
                    <p className={styles.paragraph}>
                        At Shanmuga Bhavaan, every detail is designed to feel calm, premium, and rooted in Tamil heritage.
                        From the warm cream palette to the maroon typography, the page is meant to reflect hospitality before
                        the first dish is served.
                    </p>
                    <p className={styles.paragraph}>
                        This section introduces the restaurant's tone: temple-inspired elegance, genuine South Indian vegetarian cuisine,
                        and a refined environment that feels timeless instead of trendy.
                    </p>

                    <div className={styles.actionGroup}>
                        <Button variant="primary">
                            EXPLORE MENU
                        </Button>
                        <Button variant="tertiary">
                            Plan a Visit
                        </Button>
                    </div>
                </div>

                {/* Right Column */}
                <div className={styles.rightColumn}>
                    <div className={styles.promiseBadge}>
                        <span className={styles.badgeLine} />
                        <span className={styles.badgeText}>HERITAGE PROMISE</span>
                    </div>

                    <h2 className={styles.promiseTitle}>
                        Warmth, authenticity, and calm premium dining
                    </h2>

                    <ul className={styles.featuresList}>
                        <li>
                            <span className={styles.bulletPoint}></span>
                            Temple-inspired visual language
                        </li>
                        <li>
                            <span className={styles.bulletPoint}></span>
                            Soft ivory backgrounds and maroon accents
                        </li>
                        <li>
                            <span className={styles.bulletPoint}></span>
                            Elegant typography with spacious layout
                        </li>
                        <li>
                            <span className={styles.bulletPoint}></span>
                            Subtle antique-gold detailing only where needed
                        </li>
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default WelcomeSection;
