'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroSection.module.css';

const slides = [
  {
    image: '/images/ndis-plan-management.jpg',
    alt: 'NDIS support participant with carer smiling',
    bgColor: '#7b2d8b',
    line1: 'changing lives',
    line2: 'changes',
    line3: 'everything.',
  },
  {
    image: '/images/ndis-sil-providers-perth.jpg',
    alt: 'NDIS participant working with support professional',
    bgColor: '#f47920',
    line1: 'create',
    line2: 'change that',
    line3: 'radiates.',
  },
  {
    image: '/images/trusted-ndis-providers-burwood-heights.jpg',
    alt: 'Trusted NDIS support workers empowering lives',
    bgColor: '#7b2d8b',
    line1: 'empowering',
    line2: 'every',
    line3: 'person.',
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [bottomIn, setBottomIn] = useState(false);
  const timerRef = useRef(null);

  const advance = () => {
    setActive((prev) => {
      const next = (prev + 1) % slides.length;
      setAnimKey((key) => key + 1);
      return next;
    });
  };

  useEffect(() => {
    timerRef.current = setInterval(advance, 5500);
    const t = setTimeout(() => setBottomIn(true), 600);

    return () => {
      clearInterval(timerRef.current);
      clearTimeout(t);
    };
  }, []);

  const s = slides[active];

  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.topBand} style={{ '--bg': s.bgColor }}>
        <div className={styles.photoPanel} aria-hidden="true">
          {slides.map((sl, i) => (
            <div key={sl.image} className={`${styles.slide} ${i === active ? styles.slideOn : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sl.image} alt={sl.alt} className={styles.slideImg} />
            </div>
          ))}
        </div>

        <div className={styles.textPanel}>
          <h1 key={animKey} className={styles.heading}>
            <span className={`${styles.line} ${styles.l1}`}>{s.line1}</span>
            <span className={`${styles.line} ${styles.l2}`}>{s.line2}</span>
            <span className={`${styles.line} ${styles.l3}`}>{s.line3}</span>
          </h1>
        </div>
      </div>

      <div className={`${styles.bottomBand} ${bottomIn ? styles.bottomIn : ''}`}>
        <div className={styles.bottomLeft}>
          <p className={styles.partOf}>be a part of it.</p>

          <div className={styles.bubbleWrap}>
            <div className={styles.dotRing} />
            <a href="/contact/" id="hero-get-call-btn" className={styles.bubble}>
              get a call
            </a>
          </div>
        </div>

        <div className={`${styles.sidePhoto} ${styles.sidePhotoAnim}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slides[(active + 1) % slides.length].image}
            alt="NDIS participants"
            className={styles.sideImg}
          />
        </div>
      </div>

      <div className={`${styles.changeBand} ${bottomIn ? styles.changeIn : ''}`}>
        <div className={`${styles.changePhoto} ${styles.changePhotoAnim}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slides[(active + 2) % slides.length].image}
            alt="NDIS support worker creating change"
            className={styles.changeImg}
          />
        </div>

        <div className={`${styles.changePanel} ${styles.changePanelAnim}`}>
          <h2 className={styles.changeHeading}>
            <span>create</span>
            <span>change that</span>
            <span>radiates.</span>
          </h2>
        </div>
      </div>

      <div className={styles.accentBar} />
    </section>
  );
}
