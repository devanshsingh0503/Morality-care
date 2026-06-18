import styles from './WelcomeSection.module.css';
import SlideIn from './SlideIn';

export default function WelcomeSection() {
  return (
    <section className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">ABOUT</span>

      <div className={styles.inner}>
        {/* Left: Text */}
        <SlideIn direction="left" duration="0.7s">
          <div className={styles.textCol}>
            <h2 className={styles.heading}>
              Welcome to <span className={styles.accent}>Morality Home Care</span>
            </h2>

            <p className={styles.para}>
              Since the very beginning of our establishment, we have been aiming to make participants&apos; lives better by offering them the support they need. We make sure to always keep them at the forefront whenever coming up with a support solution.
            </p>
            <p className={styles.para}>
              We are <strong>Morality Home Care</strong>, and we provide a wide range of programs to get your life on track and help you experience a seamless journey to independence. With our disability support services, we will transform your life and give it a new meaning.
            </p>
            <p className={styles.para}>
              As a trusted and reliable NDIS provider, our primary goal is to make a difference in your life by properly addressing your comfort and safety needs. With us, you can expect yourself to live your life in a fairer, easier, and more involved manner!
            </p>

            <div className={styles.btnRow}>
              <a href="/about-us/" className={styles.btnPurple}>READ MORE</a>
              <a href="/contact/" className={styles.btnOrange}>CONTACT US</a>
            </div>
          </div>
        </SlideIn>

        {/* Right: Circular Image */}
        <SlideIn direction="right" duration="0.7s" delay="0.1s">
          <div className={styles.imageCol}>
            <div className={styles.decCircle} aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/ndis-plan-management.jpg"
              alt="Morality Home Care NDIS support worker with participant"
              className={styles.circleImg}
            />
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
