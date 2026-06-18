import styles from './ParticipateCommunityPage.module.css';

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
    title: 'Social Skills Development',
    desc: 'Participants receive guidance and training to enhance their social skills. This can include communication, interaction, and self-expression techniques, which empower them to connect with others more effectively.'
  },
  {
    title: 'Community Participation Activities',
    desc: 'Supporting participants to take part in local events, cultural activities, clubs, and group programs that encourage inclusion, meaningful connections, and active engagement within the community.'
  },
  {
    title: 'Capacity Building',
    desc: 'Targeted programs designed to build individual strengths, confidence, and abilities — enabling participants to develop the skills needed to live more independently and pursue their personal goals.'
  },
  {
    title: 'Transport Assistance',
    desc: 'Providing safe and reliable transport support to help participants travel to and from community activities, appointments, and social events — ensuring access is never a barrier to participation.'
  },
  {
    title: 'Access to Community Facilities',
    desc: 'Assisting participants to access libraries, recreation centres, sporting venues, arts spaces, and other public facilities — fostering a sense of belonging and active citizenship in the broader community.'
  }
];

const benefits = [
  {
    title: 'Boosts Social Skills and Confidence',
    desc: 'Our structured social skills programs help participants communicate more effectively, build meaningful relationships, and feel more confident engaging with people in their community.'
  },
  {
    title: 'Promotes Active Community Inclusion',
    desc: 'We support participants to genuinely become part of their community — attending local events, joining groups, and forming lasting connections that reduce isolation and improve well-being.'
  },
  {
    title: 'Personalised and Goal-Driven Support',
    desc: 'Every support plan is tailored to the individual\'s NDIS goals, strengths, and aspirations. We work alongside participants and their families to design meaningful community experiences.'
  },
  {
    title: 'Experienced and Compassionate Team',
    desc: 'Our dedicated support workers are trained in disability support and community engagement, providing respectful, professional, and person-centred assistance at every step.'
  },
  {
    title: 'Enriched Well-Being and Independence',
    desc: 'Engaging in community life leads to improved mental health, greater self-sufficiency, and a stronger sense of purpose — helping participants lead enriched, fulfilling lives.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0125?',
    a: 'Registration Group 0125 — Participate Community covers supports designed to help NDIS participants actively engage with their communities. It aims to foster social inclusion, skill development, and overall well-being.'
  },
  {
    q: 'Who is eligible for Participate Community supports?',
    a: 'Eligibility is determined based on your specific goals and needs as outlined in your NDIS plan. Your plan will outline the necessary supports required, and service providers will assist accordingly. Contact us to review your plan and identify available funding.'
  },
  {
    q: 'Can I choose my own service provider for 0125 supports?',
    a: 'Yes. Participants and their families have the flexibility to choose their preferred service provider. It is essential to consider the provider\'s experience, qualifications, and their ability to cater to the specific needs and preferences of the participant.'
  },
  {
    q: 'How do I get started with Morality Home Care?',
    a: 'Simply contact us via phone, email, or the referral form on our website. Our friendly team will guide you through the onboarding process and match you with the right supports and community activities.'
  }
];

export default function ParticipateCommunityPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/innovative-community.png" alt="NDIS Participate Community" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0125</span>
          <h1 className={styles.heroTitle}>Participate Community</h1>
          <p className={styles.heroSub}>
            Helping NDIS participants actively engage with their communities — fostering social inclusion, building skills, and enhancing overall well-being across Adelaide and South Australia.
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
          <h2 className={styles.introHeading}>What is Participate Community (0125)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>&quot;0125 — Participate Community&quot;</strong> encompasses a wide range of support services designed to help NDIS participants actively engage with their communities. Its primary aim is to foster social inclusion, support skill development, and enhance the overall well-being of individuals with disabilities.
          </p>
          <p className={styles.introPara}>
            This registration group acknowledges that being an active part of one&apos;s community is not just a right but also a fundamental human need. At Morality Home Care, we deliver these supports with a person-centred approach — keeping your goals, comfort, and dignity at the heart of everything we do.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0125</h2>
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

      {/* ── Eligibility & Choosing Provider ── */}
      <section className={styles.eligibilitySection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Eligibility & Provider Choice</div>
          <h2 className={styles.sectionHeading}>Everything You Need to Know</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoCardTitle}>Eligibility for NDIS Registration Group 0125</h3>
              <p className={styles.infoCardText}>
                To access the services within the &quot;Participate Community&quot; group, NDIS participants need to meet certain eligibility criteria. Eligibility is determined based on your specific goals and needs, as outlined in your NDIS plan. Your plan will outline the necessary supports required, and service providers will tailor their assistance accordingly. If you&apos;re unsure about your eligibility, our team is happy to review your plan and guide you through the process.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3 className={styles.infoCardTitle}>Choosing a Service Provider</h3>
              <p className={styles.infoCardText}>
                Participants and their families have the flexibility to choose their preferred service provider for services related to NDIS Registration Group 0125. It is essential to consider the provider&apos;s experience, qualifications, and their ability to cater to the specific needs and preferences of the participant. At Morality Home Care, we combine compassionate care with professional expertise to deliver community supports that truly make a difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className={styles.benefitsSection}>
        <div className={styles.inner}>
          <div className={styles.benefitsSplit}>
            <div className={styles.benefitsText}>
              <div className={styles.introBadge}>Bridging Gaps</div>
              <h2 className={styles.sectionHeading}>Bridging Gaps and Building Inclusive Lives in Group 0125</h2>
              <p className={styles.introPara} style={{ marginBottom: '28px' }}>
                As a dedicated NDIS service provider, Morality Home Care recognises the importance of NDIS Registration Group 0125 — Participate Community. This vital category is at the heart of the NDIS mission to build an inclusive society where people with disabilities actively engage in their communities.
              </p>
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
              <img src="/images/ndis-plan-management.jpg" alt="NDIS Community Support Worker" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Ready to Connect with Your Community?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Participate Community services can support your NDIS journey and help you build an active, inclusive life.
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
