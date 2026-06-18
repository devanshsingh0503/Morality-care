import styles from './OurServices.module.css';
import SlideIn from './SlideIn';

const services = [
  { label: 'Accommodation / Tenancy (0101)', href: '/services/accommodation-tenancy', desc: 'Support to help you find and maintain appropriate housing tailored to your needs.' },
  { label: 'Assist Access / Maintain Employment (0102)', href: '/services/assist-access-maintain-employment', desc: 'Empowering you with skills and support to find and keep meaningful employment.' },
  { label: 'Assist-Life Stage Transition (0106)', href: '/services/assist-life-stage-transition', desc: 'Guidance through critical life transitions, ensuring stability and confidence.' },
  { label: 'Assist-Personal Activities (0107)', href: '/services/assist-personal-activities', desc: 'Compassionate assistance with daily personal routines to foster independence.' },
  { label: 'Assist-Travel / Transport (0108)', href: '/services/assist-travel-transport', desc: 'Reliable transport solutions enabling you to participate fully in your community.' },
  { label: 'Daily Tasks / Shared Living (0115)', href: '/services/daily-tasks-shared-living', desc: 'Support with daily household tasks in a shared living environment.' },
  { label: 'Innov Community Participation (0116)', href: '/services/innov-community-participation', desc: 'Engaging programs designed to build skills and foster community connections.' },
  { label: 'Development - Life Skills (0117)', href: '/services/development-life-skills', desc: 'Training and development activities to enhance your everyday life skills.' },
  { label: 'Household Tasks (0120)', href: '/services/household-tasks', desc: 'Help with essential household chores to maintain a clean and safe home.' },
  { label: 'Participate Community (0125)', href: '/services/participate-community', desc: 'Encouraging active involvement in social and civic activities.' },
  { label: 'Group / Centre Activities (0136)', href: '/services/group-centre-activities', desc: 'Inclusive group activities that promote social interaction and wellbeing.' }
];

export default function OurServices() {
  return (
    <section className={styles.container}>
      <SlideIn direction="up" duration="0.6s">
        <div className={styles.headingWrapper}>
          <h2 className={styles.heading}>Our Support Services</h2>
          <p className={styles.subtitle}>
            As your ideal NDIS provider, we offer a wide range of personalised support services tailored to your needs.
          </p>
        </div>
      </SlideIn>

      <SlideIn direction="up" duration="0.65s" delay="0.12s">
        <div className={styles.carouselContainer}>
          {/* Left Arrow Decorative */}
          <div className={`${styles.navArrow} ${styles.navLeft}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="36" height="36" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </div>

          <div className={styles.marqueeWrapper}>
            <div className={styles.marquee}>
              <div className={styles.track}>
                {services.map((svc, i) => (
                  <div key={i} className={styles.card}>
                    <div className={styles.iconShape}>
                      <svg viewBox="0 0 24 24" width="40" height="40" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </div>
                    <h3 className={styles.cardTitle}>{svc.label}</h3>
                    <p className={styles.cardDesc}>{svc.desc}</p>
                    <a href={svc.href} className={styles.cardButton}>READ MORE</a>
                  </div>
                ))}
              </div>
              <div className={styles.track} aria-hidden="true">
                {services.map((svc, i) => (
                  <div key={`dup-${i}`} className={styles.card}>
                    <div className={styles.iconShape}>
                      <svg viewBox="0 0 24 24" width="40" height="40" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </div>
                    <h3 className={styles.cardTitle}>{svc.label}</h3>
                    <p className={styles.cardDesc}>{svc.desc}</p>
                    <a href={svc.href} className={styles.cardButton}>READ MORE</a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Arrow Decorative */}
          <div className={`${styles.navArrow} ${styles.navRight}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="36" height="36" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </div>
      </SlideIn>
    </section>
  );
}
