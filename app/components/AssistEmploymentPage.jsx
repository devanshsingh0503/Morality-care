import styles from './AssistEmploymentPage.module.css';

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
    title: 'Access Assistance',
    objective: 'Facilitate individuals and groups in accessing professional networks to find employment opportunities.',
    activities: [
      'Establishing connections with relevant industry professionals and organizations.',
      'Providing resources and guidance on effective networking strategies.',
      'Offering workshops or training sessions on resume building, interview skills, and job search techniques.',
    ],
  },
  {
    title: 'Maintain Employment Support',
    objective: 'Ensuring that individuals who secure employment can successfully maintain their positions.',
    activities: [
      'Offering ongoing mentoring or coaching to address workplace challenges.',
      'Providing resources for continuous skill development and career advancement.',
      'Creating a support system for employees to address work-related issues and overcome obstacles.',
    ],
  },
  {
    title: 'Employer Engagement',
    objective: 'Fostering positive relationships between employees and employers.',
    activities: [
      'Facilitating communication between employees and employers to address concerns or feedback.',
      'Offering training programs for employers to promote a supportive work environment.',
      'Organizing events that encourage collaboration and understanding between employees and employers.',
    ],
  },
  {
    title: 'Job Retention Strategies',
    objective: 'Implementing measures to enhance job retention rates among program participants.',
    activities: [
      'Conducting periodic check-ins with employees to assess job satisfaction and address any challenges.',
      'Developing personalised retention plans that align with individual career goals.',
      'Collaborating with employers to create inclusive and accommodating workplace policies.',
    ],
  },
  {
    title: 'Skills Development',
    objective: 'Building the skills and confidence needed to succeed in the workplace.',
    activities: [
      'Providing vocational training programs tailored to individual ability and career goals.',
      'Supporting participants in obtaining certifications or qualifications.',
      'Practising workplace scenarios and communication strategies in a safe environment.',
    ],
  },
  {
    title: 'Community & Network Building',
    objective: 'Connecting participants with community resources and peer support networks.',
    activities: [
      'Linking participants to local employment services, community groups and advocacy networks.',
      'Facilitating peer mentoring between participants with similar employment goals.',
      'Supporting social inclusion through community engagement activities.',
    ],
  },
];

const benefits = [
  'Registered NDIS provider based in Adelaide, South Australia',
  'Personalised employment plans aligned to your goals and abilities',
  'Compassionate and qualified support workers available 24/7',
  'Strong links with local employers and industry networks',
  'Ongoing mentoring and coaching throughout your employment journey',
  'Regular plan reviews to ensure your supports remain effective',
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0102?',
    a: 'Group 0102 — Assist Access/Maintain Employment covers supports that help NDIS participants access, secure, and maintain meaningful employment in the open labour market.',
  },
  {
    q: 'Who is eligible for 0102 employment support?',
    a: 'Any NDIS participant whose approved plan includes funding under Assist Access/Maintain Employment can access these services. We can help you check your plan and identify available funding.',
  },
  {
    q: 'Can this program help me if I have never worked before?',
    a: 'Absolutely. Our support is designed for participants at all stages — from those exploring work for the first time to those looking to regain employment or advance their existing careers.',
  },
  {
    q: 'How do I get started?',
    a: 'Simply contact us via phone, email, or submit a referral online. Our team will guide you through the onboarding process and design a personalised employment support plan for you.',
  },
];

export default function AssistEmploymentPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/assist-employment-hero.jpg" alt="NDIS employment support" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0102</span>
          <h1 className={styles.heroTitle}>Assist Access/<wbr />Maintain Employment</h1>
          <p className={styles.heroSub}>
            Comprehensive employment support to help NDIS participants access professional networks, secure jobs, and maintain meaningful employment across Adelaide and South Australia.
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
          <h2 className={styles.introHeading}>What is Assist Access/<wbr />Maintain Employment (0102)?</h2>
          <p className={styles.introPara}>
            The <strong>"Assist Access/Maintain Employment"</strong> program is designed to provide comprehensive support to individuals and groups seeking workplace assistance. This program facilitates the connection between job seekers and potential employers by leveraging professional networks and targeted skill development.
          </p>
          <p className={styles.introPara}>
            At Morality Home Care, we believe <strong>meaningful employment</strong> transforms lives. Our experienced support workers walk alongside you every step of the way — from job search and interview preparation right through to ongoing mentoring once you are in the role.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0102</h2>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <div key={i} className={styles.serviceCard}>
                <div className={styles.cardNum}>{String(i + 1).padStart(2, '0')}</div>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardObjective}><strong>Objective:</strong> {s.objective}</p>
                <ul className={styles.cardActivities}>
                  {s.activities.map((a, j) => (
                    <li key={j}><CheckIcon /><span>{a}</span></li>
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
              <div className={styles.introBadge}>Why Choose Us</div>
              <h2 className={styles.sectionHeading}>Why Choose Morality Home Care for Employment Support?</h2>
              <ul className={styles.benefitsList}>
                {benefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <CheckIcon /><span>{b}</span>
                  </li>
                ))}
              </ul>
              <a href="/referral-form/" className={styles.btnPrimary} style={{ marginTop: '32px', display: 'inline-block' }}>Get Started Today</a>
            </div>
            <div className={styles.benefitsImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/ndis-sil-providers-perth.jpg" alt="NDIS employment support worker" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Ready to Take the Next Step in Your Employment Journey?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our employment support services can help you reach your workplace goals.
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
