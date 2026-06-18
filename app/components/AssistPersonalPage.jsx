import styles from './AssistPersonalPage.module.css';

const services = [
  {
    title: 'Bathing and Personal Hygiene',
    desc: 'This service includes assistance with bathing, showering, and maintaining personal hygiene. It can involve helping participants to get in and out of the shower, applying soap and shampoo, and ensuring that personal hygiene is maintained.'
  },
  {
    title: 'Toileting',
    desc: 'Assistance with toileting, including helping participants get on and off the toilet, managing personal hygiene, and maintaining privacy and dignity throughout.'
  },
  {
    title: 'Dressing and Undressing',
    desc: 'Support with selecting clothes, dressing, and undressing, helping participants look and feel their best while fostering as much independence as possible.'
  },
  {
    title: 'Grooming',
    desc: 'Personal grooming assistance, including hair care, shaving, brushing teeth, and general grooming to help participants maintain their personal presentation.'
  },
  {
    title: 'Eating and Drinking',
    desc: 'Assistance with meals and drinks, including help with feeding, using cutlery, and ensuring proper hydration and nutrition support.'
  },
  {
    title: 'Mobility',
    desc: 'Support with moving around the home, transferring from bed to chair, positioning, and safely navigating the environment with or without mobility aids.'
  },
  {
    title: 'Communication',
    desc: 'Assistance with communicating needs, using communication devices, and expressing preferences to foster social connections and independence.'
  },
  {
    title: 'Assistance with Medications',
    desc: 'Help with taking prescribed medications, including reminders, opening packaging, and ensuring medications are taken safely and on time.'
  },
  {
    title: 'Aids and Appliances',
    desc: 'Assistance with using personal aids, orthotics, prosthetics, and other assistive technology or appliances needed for daily tasks.'
  },
  {
    title: 'Continence Management',
    desc: 'Compassionate support with managing continence needs, including pads, catheters, or other management plans as prescribed.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0107?',
    a: 'Group 0107 — Assist-Personal Activities covers supports that help NDIS participants carry out daily tasks and personal activities independently, ensuring privacy and dignity.'
  },
  {
    q: 'How are support plans designed?',
    a: 'We design support plans around your routine. Our support workers visit at times that suit you to help with morning routines, meal times, or evening preparation.'
  },
  {
    q: 'Can I choose my own support worker?',
    a: 'Absolutely. We believe that a strong bond between you and your support worker is crucial. We match you with workers who share your interests and respect your lifestyle.'
  },
  {
    q: 'Are your services available 24/7?',
    a: 'Yes, Morality Home Care provides round-the-clock support, including overnight care and emergency assistance if specified in your NDIS plan.'
  }
];

export default function AssistPersonalPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/assist-personal-hero.png" alt="NDIS Assist Personal Activities support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0107</span>
          <h1 className={styles.heroTitle}>Assist-Personal Activities</h1>
          <p className={styles.heroSub}>
            Compassionate support and assistance with daily routines, helping NDIS participants maintain independence, health, and dignity in their homes.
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
          <h2 className={styles.introHeading}>What is Assist-Personal Activities (0107)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group 0107, known as <strong>"Assist-Personal Activities,"</strong> encompasses a broad range of support services aimed at helping NDIS participants to carry out daily tasks and personal activities.
          </p>
          <p className={styles.introPara}>
            This group is designed to ensure that individuals with disabilities can maintain their <strong>independence and dignity</strong> by receiving assistance with activities they may find challenging due to their disability. At Morality Home Care, we respect your home and personal space, delivering care with the utmost respect and empathy.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0107</h2>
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
              <h2 className={styles.sectionHeading}>Who Can Access NDIS Registration Group 0107?</h2>
              <p className={styles.accessPara}>
                To access services within NDIS Registration Group 0107, individuals must be NDIS participants with a disability that significantly impacts their ability to perform personal activities independently.
              </p>
              <p className={styles.accessParaHighlight}>
                Eligibility and the specific support needs are determined through the NDIS planning process. Morality Home Care can help guide you through this process and assist with matching your plan outcomes to the exact care supports needed.
              </p>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/assist-personal-care.png" alt="Caregiver assisting participant with daily tasks" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Looking for Compassionate Personal Support?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Personal Activities support services can help you or your loved one live independently.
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
