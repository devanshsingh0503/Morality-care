'use client';

import { useEffect, useState } from 'react';
import styles from './MapSection.module.css';

export default function MapSection() {
  const [isPositioned, setIsPositioned] = useState(false);

  useEffect(() => {
    const tryPositionMap = () => {
      const footer = document.querySelector('footer');
      const mapEl = document.getElementById('adelaide-map-section');
      if (footer && mapEl) {
        footer.parentNode.insertBefore(mapEl, footer);
        setIsPositioned(true);
        return true;
      }
      return false;
    };

    // Try immediately
    if (!tryPositionMap()) {
      const interval = setInterval(() => {
        if (tryPositionMap()) {
          clearInterval(interval);
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, []);

  return (
    <section
      id="adelaide-map-section"
      className={styles.section}
      style={{ display: isPositioned ? 'block' : 'none' }}
    >
      <iframe
        title="Adelaide Location Map"
        src="https://maps.google.com/maps?q=Adelaide,%20South%20Australia,%20Australia&t=&z=12&ie=UTF8&iwloc=&output=embed"
        className={styles.mapFrame}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
