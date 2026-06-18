import styles from './AssistTravelPage.module.css';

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
    title: 'Assistance with Public Transport',
    desc: 'NDIS participants can receive support with using public transportation, such as buses, trains, and trams. This assistance may include travel training, help with planning routes, and accessing accessible transport options.'
  },
  {
    title: 'Assistance with Vehicle Modification',
    desc: 'Support for participants to modify their personal or family vehicles, enabling easier boarding, wheelchair transport, and safer travel.'
  },
  {
    title: 'Transport for Community Activities',
    desc: 'Assistance and transport support to enable participants to attend community gatherings, social meetups, sports events, and other recreational routines.'
  },
  {
    title: 'Travel Support for Employment',
    desc: 'Targeted travel assistance and support to ensure participants can travel to and from their workplace or job training sessions reliably.'
  },
  {
    title: 'Travel for Medical Appointments',
    desc: 'Reliable travel support to help participants attend doctor visits, therapy sessions, and other medical appointments safely and on time.'
  }
];

const accessSteps = [
  {
    title: 'NDIS Plan',
    desc: 'Participants need to have an approved NDIS plan. The plan will outline their individual goals and needs, including the specific support they require for travel and transportation.'
  },
  {
    title: 'Service Provider',
    desc: 'Once the plan is approved, individuals can choose registered NDIS service providers that offer services under NDIS Registration Group 0108.'
  },
  {
    title: 'Support Coordination',
    desc: 'Some participants may opt to work with a support coordinator to help them navigate the NDIS and connect with suitable service providers.'
  },
  {
    title: 'Implementing the Plan',
    desc: 'Participants and their chosen service providers will work together to implement the plan, ensuring that transportation and travel support align with the participant\'s goals and needs.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0108?',
    a: 'Group 0108 — Assist-Travel/Transport covers supports that help NDIS participants build independence in traveling, using public transport, and accessing private transport options.'
  },
  {
    q: 'Does 0108 cover the cost of taxi fares?',
    a: 'Under certain circumstances, NDIS transport funding can be used as a contribution towards transport costs (like taxis or rideshares) if you are unable to use public transport. We can help clarify this based on your plan.'
  },
  {
    q: 'Can a support worker drive me in their own car?',
    a: 'Yes. Our qualified support workers can provide transport in their vehicles or accompany you on public transit, helping you navigate your journeys safely.'
  },
  {
    q: 'How do I begin travel support with Morality Home Care?',
    a: 'Simply contact our team via phone or make an online referral. We will check your NDIS plan funding, understand your travel goals, and match you with the right support workers.'
  }
];

export default function AssistTravelPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/assist-travel-hero.png" alt="NDIS Assist Travel and Transport support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0108</span>
          <h1 className={styles.heroTitle}>Assist-Travel/Transport</h1>
          <p className={styles.heroSub}>
            Reliable transport and travel support enabling NDIS participants to travel independently, build transit skills, and access their community safely.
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
          <h2 className={styles.introHeading}>What is Assist-Travel/Transport (0108)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group 0108, labeled <strong>"Assist-Travel/Transport,"</strong> includes services that are designed to facilitate and support the travel and transport needs of NDIS participants.
          </p>
          <p className={styles.introPara}>
            At Morality Home Care, we focus on helping you build the capacity to travel independently, whether that involves transit training on public networks or providing direct transport support. We aim to connect you seamlessly with your work, study, medical appointments, and social circles.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0108</h2>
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

      {/* ── Who Can Access ── */}
      <section className={styles.accessSection}>
        <div className={styles.inner}>
          <div className={styles.benefitsSplit}>
            <div className={styles.benefitsText}>
              <div className={styles.introBadge}>Eligibility</div>
              <h2 className={styles.sectionHeading}>Who Can Access NDIS Registration Group 0108?</h2>
              <p className={styles.accessPara}>
                To access the services and supports under NDIS Registration Group 0108, individuals must meet the eligibility criteria of the NDIS. Typically, this means that a person must have a permanent and significant disability that substantially impacts their daily life.
              </p>
              <p className={styles.accessParaHighlight}>
                Morality Home Care is committed to assisting participants in making the most of their transport budgets, providing support that aligns perfectly with NDIS criteria and individual goals.
              </p>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/assist-travel-support.png" alt="Caregiver planning travel route with participant" className={styles.roundImg} />
            </div>
          </div>
        </div>
      </section>

      {/* ── How to Access ── */}
      <section className={styles.howToSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Accessing Services</div>
          <h2 className={styles.sectionHeading}>How to Access NDIS Registration Group 0108 Services</h2>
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
          <h2 className={styles.ctaTitle}>Need Reliable Travel & Transport Support?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our travel and transportation services can help you reach your goals.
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
