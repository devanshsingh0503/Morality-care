import styles from './DevelopmentLifeSkillsPage.module.css';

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
    title: 'Daily Living Skills',
    bullets: [
      'Personal hygiene and grooming.',
      'Cooking and meal preparation.',
      'Cleaning and household management.',
      'Budgeting and money management.',
      'Time management and organisation.'
    ]
  },
  {
    title: 'Communication and Social Skills',
    bullets: [
      'Effective communication.',
      'Interpersonal relationships.',
      'Conflict resolution.',
      'Social integration and participation.'
    ]
  },
  {
    title: 'Mobility and Independence',
    bullets: [
      'Mobility training.',
      'Assisting with transportation.',
      'Developing self-reliance and independence.'
    ]
  },
  {
    title: 'Self-Care and Self-Management',
    bullets: [
      'Medication management.',
      'Health and well-being.',
      'Emotional regulation and stress management.',
      'Goal setting and decision making.'
    ]
  }
];

const benefits = [
  {
    title: 'Promotes Independence',
    desc: 'By equipping participants with essential life skills, this registration group empowers individuals to live more independently, reducing their reliance on others.'
  },
  {
    title: 'Enhances Quality of Life',
    desc: 'Learning and mastering life skills leads to a higher quality of life, greater self-esteem, and a sense of accomplishment.'
  },
  {
    title: 'Social Inclusion',
    desc: 'Developing communication and social skills helps participants interact more effectively with others, fostering social inclusion and relationships.'
  },
  {
    title: 'Increased Opportunities',
    desc: 'Improved life skills open up more opportunities for education, employment, and community participation.'
  },
  {
    title: 'Customised Support',
    desc: 'Morality Home Care provides customized training and support plans tailored specifically to each individual\'s unique goals and needs.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0117?',
    a: 'Registration Group 0117 — Development-Life Skills focuses on training and development activities to help participants develop skills for independent living and community access.'
  },
  {
    q: 'Can life skills training be done in my own home?',
    a: 'Yes, our experienced support workers can assist you directly in your home, which is often the best environment to practice cooking, cleaning, and daily household routines.'
  },
  {
    q: 'How are the training goals established?',
    a: 'We work closely with you, your family, or your coordinator to outline specific personal goals (such as learning to use public transport or managing a weekly budget) and design a support schedule around them.'
  }
];

export default function DevelopmentLifeSkillsPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/trusted-ndis-providers-burwood-heights.jpg" alt="NDIS Development-Life Skills" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0117</span>
          <h1 className={styles.heroTitle}>Development- Life Skills</h1>
          <p className={styles.heroSub}>
            Empowering NDIS participants to acquire and improve essential life skills, enhancing independence, social inclusion, and overall well-being.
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
          <h2 className={styles.introHeading}>What is NDIS Registration Group 0117 – Development- Life Skills?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>&quot;0117 — Development- Life Skills&quot;</strong> encompasses a wide range of services and supports aimed at helping participants acquire and improve essential life skills.
          </p>
          <p className={styles.introPara}>
            These skills are crucial for enhancing the independence, social inclusion, and overall well-being of individuals with disabilities. At Morality Home Care, we offer custom supports tailored to help you build the capacity to manage your life with confidence and pride.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0117</h2>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <div key={i} className={styles.serviceCard}>
                <div className={styles.cardNum}>{String(i + 1).padStart(2, '0')}</div>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <ul className={styles.bulletList}>
                  {s.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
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
              <div className={styles.introBadge}>Why It Matters</div>
              <h2 className={styles.sectionHeading}>Why Development- Life Skills is Crucial</h2>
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
              <img src="/images/ndis-plan-management.jpg" alt="NDIS Skill Training" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Ready to Develop Essential Life Skills?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Development- Life Skills services can support your NDIS journey.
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
