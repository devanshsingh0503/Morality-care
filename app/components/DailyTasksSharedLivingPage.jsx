import styles from './DailyTasksSharedLivingPage.module.css';

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function CircleDotIcon() {
  return (
    <svg className={styles.circleDotIcon} viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

const services = [
  {
    title: 'Personal Care',
    desc: 'Personal care services within this registration group include assistance with activities such as bathing, grooming, dressing, and toileting. These services are tailored to the individual\'s specific needs and aim to enhance their personal hygiene and overall well-being.'
  },
  {
    title: 'Household Tasks',
    desc: 'Support with everyday household tasks including cleaning, laundry, vacuuming, and general home maintenance to ensure a safe, clean, and comfortable living environment for participants.'
  },
  {
    title: 'Assistance with Shared Living Arrangements',
    desc: 'Dedicated support for participants living in shared accommodation, helping to coordinate routines, navigate shared responsibilities, and foster positive relationships with housemates.'
  },
  {
    title: 'Meal Preparation and Planning',
    desc: 'Helping participants plan nutritious meals, shop for groceries, and prepare food safely — building independence in the kitchen while ensuring dietary needs and preferences are met.'
  },
  {
    title: 'Transport Assistance',
    desc: 'Support with travel to community activities, medical appointments, social engagements, and daily errands — helping participants remain connected and active in their community.'
  },
  {
    title: 'Supported Independent Living (SIL)',
    desc: 'Comprehensive support for participants living independently or in shared arrangements, providing the right level of assistance with daily tasks to maximise independence and quality of life.'
  },
];

const accessSteps = [
  {
    title: 'NDIS Eligibility Assessment',
    desc: 'Eligibility is determined through an assessment that considers the individual\'s disability, its impact on their daily life, and their goals and aspirations.'
  },
  {
    title: 'Develop Your NDIS Plan',
    desc: 'Once eligible, participants work with their NDIS planner to develop a personalised plan that includes the specific services required from Registration Group 0115.'
  },
  {
    title: 'Choose a Registered Provider',
    desc: 'Select Morality Home Care as your registered NDIS service provider for 0115 Daily Tasks/Shared Living supports, ensuring quality and compliance.'
  },
  {
    title: 'Plan Implementation & Review',
    desc: 'Funding is allocated as part of your individualised NDIS plan, based on your unique needs, goals, and the level of support required. Plans are reviewed regularly.'
  },
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0115?',
    a: 'Registration Group 0115 — Daily Tasks/Shared Living covers a comprehensive set of services designed to assist people with disabilities in their everyday activities and support their shared living arrangements, focusing on independence and community participation.',
  },
  {
    q: 'Who is eligible for 0115 Daily Tasks/Shared Living support?',
    a: 'Any NDIS participant whose approved plan includes funding under Daily Tasks/Shared Living can access these services. Eligibility is determined through an NDIS assessment considering your disability and its impact on daily life.',
  },
  {
    q: 'Can I receive both personal care and household support?',
    a: 'Yes. Our 0115 services cover a broad range of daily living supports — from personal care like bathing and grooming to household tasks like cleaning and meal preparation, all under one plan.',
  },
  {
    q: 'How do I get started with Morality Home Care for 0115 services?',
    a: 'Simply contact our team via phone, email, or submit a referral online. We will review your NDIS plan, understand your daily living goals, and design a personalised support arrangement that fits your lifestyle.',
  },
];

export default function DailyTasksSharedLivingPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/shared-living-hero.png" alt="NDIS Daily Tasks Shared Living support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0115</span>
          <h1 className={styles.heroTitle}>Daily Tasks / Shared Living</h1>
          <p className={styles.heroSub}>
            Comprehensive daily living support and shared accommodation assistance for NDIS participants — promoting independence, dignity, and community connection across Adelaide.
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
          <h2 className={styles.introHeading}>What is Daily Tasks / Shared Living (0115)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group 0115, <strong>&quot;Daily Tasks/Shared Living,&quot;</strong> covers a comprehensive set of services designed to assist people with disabilities in their everyday activities and support their shared living arrangements.
          </p>
          <p className={styles.introPara}>
            This group focuses on promoting <strong>independence, community participation, and social inclusion</strong> by addressing various daily needs and tasks. At Morality Home Care, we deliver these supports with warmth, respect, and a genuine commitment to your goals.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0115</h2>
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

      {/* ── Eligibility & Funding (split layout with image) ── */}
      <section className={styles.accessSection}>
        <div className={styles.inner}>
          <div className={styles.benefitsSplit}>
            <div className={styles.benefitsText}>
              <div className={styles.introBadge}>Eligibility &amp; Funding</div>
              <h2 className={styles.sectionHeading}>Who Can Access NDIS Registration Group 0115?</h2>
              <p className={styles.accessPara}>
                To access services within NDIS Registration Group 0115, individuals must first be deemed eligible for the NDIS. Eligibility is determined through an assessment process that considers the individual&apos;s disability, its impact on their daily life, and their goals and aspirations.
              </p>
              <p className={styles.accessPara}>
                Once eligible, participants can work with their NDIS planner to develop a personalised plan that includes the specific services required from this group.
              </p>
              <p className={styles.accessParaHighlight}>
                Funding for services within Registration Group 0115 is allocated as part of the participant&apos;s individualised NDIS plan, based on their unique needs, goals, and the level of support required.
              </p>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img
                src="/images/shared-living-cooking.png"
                alt="Support worker and participant cooking together"
                className={styles.roundImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── How to Access ── */}
      <section className={styles.howToSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Accessing Services</div>
          <h2 className={styles.sectionHeading}>How to Access NDIS Registration Group 0115 Services</h2>
          <ul className={styles.customCircleList}>
            {accessSteps.map((step, i) => (
              <li key={i} className={styles.circleItem}>
                <CircleDotIcon />
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </li>
            ))}
          </ul>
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
          <h2 className={styles.ctaTitle}>Ready to Get Daily Living Support?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Daily Tasks and Shared Living services can help you live independently and confidently.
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
