import React from 'react';
import styles from './SectionTitle.module.css';

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const containerClass = `${styles.wrapper} ${styles[align]} ${className}`.trim();

  return (
    <div className={containerClass}>
      {subtitle && <span className="caption">{subtitle}</span>}
      <h2 className={styles.heading}>{title}</h2>
      <div className={styles.divider} aria-hidden="true" />
    </div>
  );
};

export default SectionTitle;
