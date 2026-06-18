import styles from './AssistLifeStagePage.module.css';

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
    title: 'Life Skills Development',
    desc: 'Training and support to build daily living skills, such as meal preparation, budgeting, and personal care, promoting self-reliance.'
  },
  {
    title: 'Social Skills and Community Engagement',
    desc: 'Enhancing interpersonal skills and confidence to participate actively in social, recreational, and community activities.'
  },
  {
    title: 'Health and Well-being',
    desc: 'Assisting with the management of physical and mental health, establishing healthy routines, and accessing health services.'
  },
  {
    title: 'Education and Employment Support',
    desc: 'Guiding participants through transitions from school to higher education, training, or finding and maintaining work.'
  },
  {
    title: 'Housing and Accommodation Assistance',
    desc: 'Helping participants find suitable living arrangements, move into new homes, and transition to independent or supported living.'
  },
  {
    title: 'Assistance with Major Life Changes',
    desc: 'Comprehensive support to navigate significant life transitions, such as moving, starting a new program, or adapting to changes in care.'
  }
];

const benefitItems = [
  'Young adults with disabilities transitioning from school to independent living or further education.',
  'People with disabilities moving out of their family home and into supported or independent accommodation.',
  'Individuals experiencing significant life changes that require guidance and support.'
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0106?',
    a: 'Registration Group 0106 (Assist-Life Stage, Transition) includes short- and long-term support focused on strengthening a participant\'s ability to coordinate their supports, transition between life stages, and manage their daily tasks independently.'
  },
  {
    q: 'What does a transition support plan look like?',
    a: 'A transition support plan is customized to your needs. For instance, if you are transitioning from school to employment, we focus on skill-building, resume preparation, and transport training. If you are moving to a new home, we assist in finding housing, setting up tenancy, and adjusting to the new environment.'
  },
  {
    q: 'Can I use my 0106 funding for daily life skills development?',
    a: 'Yes, developing daily living and life skills (like cooking, budget management, and communication) is a core part of the Assist-Life Stage, Transition service, as it prepares you for long-term independence.'
  },
  {
    q: 'How does Morality Home Care help with major life transitions?',
    a: 'We provide a dedicated support worker who works closely with you, your family, and support coordinators. We help you set goals, learn new skills step-by-step, coordinate other NDIS services, and build the confidence needed for the transition.'
  }
];

export default function AssistLifeStagePage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/assist-life-stage-hero.png" alt="NDIS Assist Life Stage and Transition support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0106</span>
          <h1 className={styles.heroTitle}>Assist-Life Stage and Transition</h1>
          <p className={styles.heroSub}>
            Supporting NDIS participants during significant life stages, building capacity, and enabling smooth transitions to independent living and community life across Adelaide.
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
          <h2 className={styles.introHeading}>What is Assist-Life Stage and Transition (0106)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>"0106 — Assist-Life Stage, Transition"</strong> is a crucial component of the NDIS service offerings. This category primarily focuses on providing support and assistance to NDIS participants during significant life stages and transitions.
          </p>
          <p className={styles.introPara}>
            These transitions may include moving from school to adulthood, shifting from the family home to independent living, or adapting to major life changes. At Morality Home Care, we tailor our services to help participants build capacity, manage their supports, and move confidently towards their personal goals.
          </p>
        </div>
      </section>

      {/* ── Services Covered under NDIS Registration Group 0106 ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0106</h2>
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

      {/* ── Who Can Benefit ── */}
      <section className={styles.benefitSection}>
        <div className={styles.inner}>
          <div className={styles.benefitsSplit}>
            <div className={styles.benefitsText}>
              <div className={styles.introBadge}>Who Can Benefit</div>
              <h2 className={styles.sectionHeading}>Who Can Benefit from NDIS Registration Group 0106?</h2>
              <p className={styles.benefitPara}>
                This registration group is particularly beneficial for individuals with disabilities who are navigating important life transitions. It can provide the support needed to foster independence, develop essential life skills, and successfully adapt to new life stages.
              </p>
              <p className={styles.benefitParaSub}>
                Examples of individuals who may benefit from NDIS Registration Group 0106 include:
              </p>
              <ul className={styles.customCircleList}>
                {benefitItems.map((item, i) => (
                  <li key={i} className={styles.circleItem}>
                    <CircleDotIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/assist-life-stage-cooking.png" alt="Caregiver helping participant with cooking" className={styles.roundImg} />
            </div>
          </div>
        </div>
      </section>

      {/* ── How to Access ── */}
      <section className={styles.accessSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Accessing Services</div>
          <h2 className={styles.sectionHeading}>How to Access NDIS Registration Group 0106 Services</h2>
          <p className={styles.accessPara}>
            Accessing services under NDIS Registration Group 0106 is typically done in collaboration with your NDIS plan and a qualified NDIS provider. The process may involve assessment, goal-setting, and the creation of a plan that outlines the specific support services required.
          </p>
          <p className={styles.accessPara}>
            The NDIS is committed to ensuring that individuals with disabilities receive the support they need to live fulfilling and independent lives, and NDIS Registration Group 0106 plays a vital role in achieving this goal.
          </p>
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
          <h2 className={styles.ctaTitle}>Ready to Transition with Confidence?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Assist-Life Stage and Transition services can support your NDIS journey.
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
