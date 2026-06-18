import styles from './AccommodationTenancyPage.module.css';

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

const services = [
  { title: 'Assistance with Daily Living', desc: 'Support with everyday tasks to help you live independently and comfortably in your home.' },
  { title: 'Home Modification Support', desc: 'Assistance with modifications to your home environment to improve safety and accessibility.' },
  { title: 'Tenancy Assistance', desc: 'Help with securing, maintaining, and managing tenancy agreements for NDIS participants.' },
  { title: 'Support Coordination', desc: 'Coordinating services and supports to maximise your NDIS plan outcomes.' },
  { title: 'Shared Living Support', desc: 'Support for participants in shared living arrangements, fostering community and independence.' },
  { title: 'Crisis & Emergency Housing', desc: 'Rapid response support for participants facing housing instability or emergencies.' },
];

const benefits = [
  'Registered NDIS provider based in Adelaide, South Australia',
  'Personalised support plans tailored to your unique housing needs',
  'Experienced and compassionate support workers available 24/7',
  'Person-centred approach ensuring you remain in control',
  'Transparent communication with participants, families, and coordinators',
  'Ongoing review and adjustment of your support arrangements',
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0101?',
    a: 'Group 0101 — Accommodation/Tenancy covers supports to help NDIS participants secure appropriate housing, maintain tenancy, and live independently in their communities.',
  },
  {
    q: 'Who is eligible for Accommodation/Tenancy support?',
    a: 'Any NDIS participant whose plan includes funding for Accommodation/Tenancy supports may access these services. Contact us to review your plan and identify available funding.',
  },
  {
    q: 'Can I choose my own home or living arrangement?',
    a: 'Absolutely. We respect your right to choose where and how you live. Our team will support whatever housing arrangement best suits your goals and lifestyle.',
  },
  {
    q: 'How do I get started with Morality Home Care?',
    a: 'Simply contact us via phone, email, or the referral form on our website. Our team will guide you through the onboarding process and connect you with the right supports.',
  },
];

export default function AccommodationTenancyPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/accommodation-hero.jpg" alt="NDIS Accommodation support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0101</span>
          <h1 className={styles.heroTitle}>Accommodation/<wbr />Tenancy</h1>
          <p className={styles.heroSub}>
            Supporting NDIS participants to secure appropriate housing, maintain tenancy, and live independently across Adelaide and South Australia.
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
          <h2 className={styles.introHeading}>What is Accommodation/<wbr />Tenancy (0101)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>"0101 — Accommodation/Tenancy"</strong> is an essential part of the NDIS framework. It encompasses a range of services and supports designed to help participants with disabilities secure appropriate housing and maintain their tenancy arrangements.
          </p>
          <p className={styles.introPara}>
            The goal is to empower individuals with disabilities to live <strong>independently</strong> and participate fully in their communities. At Morality Home Care, we deliver these supports with a person-centred approach — keeping your goals, comfort, and dignity at the heart of everything we do.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0101</h2>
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
              <h2 className={styles.sectionHeading}>Why Choose Morality Home Care for Accommodation Support?</h2>
              <ul className={styles.benefitsList}>
                {benefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <CheckIcon />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a href="/referral-form/" className={styles.btnPrimary} style={{ marginTop: '32px', display: 'inline-block' }}>Get Started Today</a>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/ndis-plan-management.jpg" alt="NDIS support worker" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Ready to Secure the Right Home Support?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Accommodation/Tenancy services can support your NDIS journey.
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
