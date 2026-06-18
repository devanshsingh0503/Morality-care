import styles from './ServicePage.module.css';

export default function ServicePage({ title, code, hero, intro, points, benefits, cta }) {
  return (
    <main className={styles.main}>
      {/* Hero */}
      <section className={styles.hero} style={{ '--accent': hero.color }}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>{code}</span>
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroSub}>{intro}</p>
          <a href="/referral-form/" className={styles.heroBtn}>Get Started</a>
        </div>
        <div className={styles.heroImgWrap} aria-hidden="true">
          <div className={styles.heroImgCircle} style={{ backgroundImage: `url(${hero.image})` }} />
        </div>
      </section>

      {/* Points */}
      <section className={styles.pointsSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.sectionHeading}>How We Help</h2>
          <div className={styles.pointsGrid}>
            {points.map((p, i) => (
              <div key={i} className={styles.pointCard}>
                <div className={styles.pointNum}>{String(i + 1).padStart(2, '0')}</div>
                <h3 className={styles.pointTitle}>{p.title}</h3>
                <p className={styles.pointDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className={styles.benefitsSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.sectionHeading}>Key Benefits</h2>
          <ul className={styles.benefitsList}>
            {benefits.map((b, i) => (
              <li key={i} className={styles.benefitItem}>
                <svg className={styles.checkIcon} viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>{cta?.title || 'Ready to get started?'}</h2>
          <p className={styles.ctaText}>{cta?.text || 'Contact Morality Home Care today to discuss how we can support your NDIS journey.'}</p>
          <div className={styles.ctaBtns}>
            <a href="/referral-form/" className={styles.ctaBtnPrimary}>Make a Referral</a>
            <a href="/contact/" className={styles.ctaBtnSecondary}>Contact Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
