import styles from './HouseholdTasksPage.module.css';

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

const services = [
  {
    title: 'Cleaning and Tidying',
    desc: 'Assistance with vacuuming, mopping, dusting, and general tidying to keep your home clean, safe, and comfortable — tailored to your preferences and schedule.'
  },
  {
    title: 'Laundry and Linen Management',
    desc: 'Support with washing, drying, folding, and ironing clothes and bed linen so your home stays fresh and organised without the physical strain.'
  },
  {
    title: 'Meal Preparation and Kitchen Cleaning',
    desc: 'Helping with grocery shopping, preparing nutritious meals, washing dishes, and keeping kitchen surfaces hygienic and safe to use every day.'
  },
  {
    title: 'Garden and Outdoor Maintenance',
    desc: 'Light garden upkeep such as mowing lawns, watering plants, and sweeping outdoor areas to maintain a safe and pleasant living environment.'
  },
  {
    title: 'Home Organisation',
    desc: 'Assistance with decluttering spaces, organising storage, managing supplies, and setting up systems that make day-to-day living easier and more manageable.'
  },
  {
    title: 'Errands and Shopping Assistance',
    desc: 'Support with running essential errands — including grocery shopping, collecting prescriptions, and other tasks — ensuring your household runs smoothly.'
  }
];

const benefits = [
  {
    title: 'Promotes Independent Living',
    desc: 'By taking care of household tasks that may be difficult due to disability, we empower participants to focus on what matters most and live more independently.'
  },
  {
    title: 'Safe and Healthy Home Environment',
    desc: 'Regular cleaning, hygiene maintenance, and organised spaces reduce the risk of accidents and illness, creating a safe environment for daily living.'
  },
  {
    title: 'Reduced Stress and Fatigue',
    desc: 'Offloading physically demanding tasks relieves mental and physical pressure, leading to improved overall health and well-being for participants and their families.'
  },
  {
    title: 'Flexible and Personalised Scheduling',
    desc: 'Our services are scheduled around your lifestyle and routines — whether you need daily, weekly, or as-needed support, we adapt to your needs.'
  },
  {
    title: 'Person-Centred Approach',
    desc: 'We respect your choices about how your home is managed. Our support workers follow your preferences and involve you in all decisions about your household.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0120?',
    a: 'Registration Group 0120 — Household Tasks covers funded supports that assist NDIS participants with day-to-day household activities they are unable to perform themselves due to their disability.'
  },
  {
    q: 'Can household task support be provided in shared accommodation?',
    a: 'Yes. Support can be provided in private homes, shared accommodation, or supported independent living arrangements. The level of support is tailored to the individual participant\'s needs.'
  },
  {
    q: 'Does my NDIS plan need to specifically mention household tasks?',
    a: 'Your NDIS plan needs to include funding under the Core Supports — Assistance with Daily Life category to access household task supports. Contact us and we can help you understand your plan funding.'
  },
  {
    q: 'How do I get started with Morality Home Care?',
    a: 'Simply contact us via phone, email, or through the referral form on our website. Our friendly team will guide you through the onboarding process and match you with the right support workers.'
  }
];

export default function HouseholdTasksPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/household-tasks.png" alt="NDIS Household Tasks Support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0120</span>
          <h1 className={styles.heroTitle}>Household Tasks</h1>
          <p className={styles.heroSub}>
            Helping NDIS participants maintain a clean, safe, and comfortable home — so you can focus on the things that matter most in your life.
          </p>
          <div className={styles.heroBtns}>
            <a href="/referral-form/" className={styles.btnPrimary}>Make a Referral</a>
            <a href="/contact/" className={styles.btnSecondary}>Contact Us</a>
          </div>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className={styles.introSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>About This Service</div>
          <h2 className={styles.introHeading}>What is Household Tasks (0120)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>&quot;0120 — Household Tasks&quot;</strong> provides essential funded supports to help NDIS participants maintain their home environment. These supports are designed for individuals who, due to their disability, are unable to perform everyday household tasks on their own.
          </p>
          <p className={styles.introPara}>
            At Morality Home Care, we believe that a clean, organised, and well-maintained home is the foundation of a dignified and independent life. Our experienced support workers provide respectful, reliable household assistance — always putting your preferences and comfort first.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0120</h2>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <div key={i} className={styles.serviceCard}>
                <div className={styles.cardNum}>{String(i + 1).padStart(2, '0')}</div>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className={styles.benefitsSection}>
        <div className={styles.inner}>
          <div className={styles.benefitsSplit}>
            <div className={styles.benefitsText}>
              <div className={styles.introBadge}>Why Choose Us</div>
              <h2 className={styles.sectionHeading}>Benefits of NDIS Registration Group 0120</h2>
              <ul className={styles.benefitsList}>
                {benefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <CheckIcon />
                    <div>
                      <strong className={styles.benefitItemTitle}>{b.title}</strong>
                      <span>{b.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="/referral-form/" className={styles.btnPrimary} style={{ marginTop: '32px', display: 'inline-block' }}>Get Started Today</a>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/ndis-plan-management.jpg" alt="NDIS Household Support Worker" className={styles.roundImg} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faqSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>FAQ</div>
          <h2 className={styles.sectionHeading}>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            {faqs.map((f, i) => (
              <div key={i} className={styles.faqCard}>
                <div className={styles.faqQ}>{f.q}</div>
                <div className={styles.faqA}>{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready for Reliable Household Support?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Household Tasks services can make a real difference in your daily life and NDIS journey.
          </p>
          <div className={styles.ctaBtns}>
            <a href="/referral-form/" className={styles.ctaBtnPrimary}>Make a Referral</a>
            <a href="/contact/" className={styles.ctaBtnSecondary}>Contact Us</a>
          </div>
        </div>
      </section>

    </main>
  );
}
