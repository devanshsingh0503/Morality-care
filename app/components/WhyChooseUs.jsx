import styles from './WhyChooseUs.module.css';
import SlideIn from './SlideIn';

export default function WhyChooseUs() {
  return (
    <section className={styles.container}>
      <div className={styles.splitBlock}>
        {/* Left Side: Text */}
        <SlideIn direction="left" duration="0.7s">
          <div className={styles.textContent}>
            <div className={styles.badge}>Why Choose Us</div>
            <h2 className={styles.heading}>
              We are committed to empowering our community. Our highly qualified nurses and support workers are passionate about providing safe high-quality disability care to participants.
            </h2>
            <a href="/contact/" className={styles.contactButton}>CONTACT US</a>
          </div>
        </SlideIn>

        {/* Right Side: Grid */}
        <SlideIn direction="right" duration="0.7s" delay="0.1s">
          <div className={styles.gridContent}>
            <div className={`${styles.card} ${styles.primaryCard}`}>
              <div className={styles.iconWrapper}>
                 <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                   <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                 </svg>
              </div>
              <p className={styles.cardText}>Empathy and<br/>Compassion</p>
            </div>
            <div className={`${styles.card} ${styles.accentCard}`}>
              <div className={styles.iconWrapper}>
                 <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                   <circle cx="12" cy="8" r="7"></circle>
                   <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                 </svg>
              </div>
              <p className={styles.cardText}>Highly Skilled and<br/>Caring Staff</p>
            </div>
            <div className={`${styles.card} ${styles.accentCard}`}>
              <div className={styles.iconWrapper}>
                 <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                   <circle cx="12" cy="12" r="10"></circle>
                   <circle cx="12" cy="12" r="6"></circle>
                   <circle cx="12" cy="12" r="2"></circle>
                 </svg>
              </div>
              <p className={styles.cardText}>Person-Centered<br/>Approach</p>
            </div>
            <div className={`${styles.card} ${styles.primaryCard}`}>
              <div className={styles.iconWrapper}>
                 <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                   <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                 </svg>
              </div>
              <p className={styles.cardText}>Trust and<br/>Reliability</p>
            </div>
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
