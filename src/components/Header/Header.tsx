import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Our Menu', path: '/menu' },
  { label: 'Catering', path: '/catering' },
  { label: 'Visit Us', path: '/contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Add shadow/shrink effect once user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          <img src="/images/logo.png" alt="Hotel Shanmuga Bhavaan Official Logo" className={styles.logoImage} />
          <div className={styles.brandNameContainer}>
            <span className={styles.brandPrefix}>HOTEL</span>
            <span className={styles.brandMain}>
              SHANMUGA BHAVAAN <span className={styles.brandMainSecondWord}></span>
            </span>
            <span className={styles.brandTagline}>Pure Vegetarian Heritage Restaurant</span>
          </div>
        </NavLink>

        {/* Desktop Nav Links */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Order Now Button */}
        <NavLink to="/menu" className={styles.orderButton}>
          Order Now
        </NavLink>

        {/* Mobile Hamburger */}
        <button
          className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileNavList}>
          {NAV_LINKS.map((link, index) => (
            <li
              key={link.path}
              style={{ transitionDelay: isMenuOpen ? `${index * 0.06}s` : '0s' }}
            >
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive ? `${styles.mobileNavLink} ${styles.active}` : styles.mobileNavLink
                }
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li style={{ transitionDelay: isMenuOpen ? `${NAV_LINKS.length * 0.06}s` : '0s' }}>
            <NavLink to="/menu" className={styles.mobileOrderButton} onClick={closeMenu}>
              Order Now
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;