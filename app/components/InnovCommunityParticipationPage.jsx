import styles from './InnovCommunityParticipationPage.module.css';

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
    title: 'Art and Creative Workshops',
    desc: 'These workshops provide a platform for individuals to express themselves through various forms of art, such as painting, sculpture, and music. It allows them to develop new skills, gain confidence, and foster a sense of accomplishment.'
  },
  {
    title: 'Recreational and Leisure Activities',
    desc: 'Participation in sports, fitness classes, outdoor adventures, and hobby groups to support active lifestyles, physical health, and community inclusion.'
  },
  {
    title: 'Social Skills Development',
    desc: 'Programs designed to build communication skills, social competence, self-advocacy, and emotional resilience to foster lasting friendships and social integration.'
  },
  {
    title: 'Entrepreneurial Initiatives',
    desc: 'Mentorship and skill-building workshops that assist participants in starting small business ventures, creating craft products, or pursuing professional interests.'
  },
  {
    title: 'Technology and Innovation',
    desc: 'Providing access to digital literacy training, adaptive technologies, and creative online platforms that enable participants to connect and thrive in the modern world.'
  },
  {
    title: 'Community Engagement',
    desc: 'Assisting participants to attend local festivals, join community projects, and volunteer, helping them become active and valued citizens.'
  }
];

const benefits = [
  {
    title: 'Personal Growth',
    desc: 'Innovative Community Participation focuses on personal growth and development. It helps participants discover their talents, interests, and passions, thereby enhancing their self-esteem and self-confidence.'
  },
  {
    title: 'Community Inclusion',
    desc: 'By participating in community events and activities, individuals with disabilities can form connections and become active members of their communities. This promotes a sense of belonging and acceptance.'
  },
  {
    title: 'Enhanced Independence',
    desc: 'The programs and services offered under this registration group encourage independence and self-reliance. Participants learn important life skills and become more self-sufficient.'
  },
  {
    title: 'Holistic Well-being',
    desc: 'Engaging in creative, social, and recreational activities contributes to improved mental and emotional well-being. It fosters a positive outlook on life and helps manage stress and anxiety.'
  },
  {
    title: 'Entrepreneurial Opportunities',
    desc: 'For those interested in entrepreneurship, this registration group opens doors to business development, allowing individuals to pursue their dreams and generate income.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0116?',
    a: 'Registration Group 0116 — Innovative Community Participation covers supports designed to help NDIS participants connect with their communities through innovative, creative, and skill-building activities.'
  },
  {
    q: 'How do I access funding for Registration Group 0116?',
    a: 'Eligibility is based on your NDIS plan and goals. If your plan has funding under "Increased Social and Community Participation", you can typically use it for these innovative services.'
  },
  {
    q: 'Can these services help me build a business?',
    a: 'Yes! Under the Entrepreneurial Initiatives of Group 0116, we support participants in developing entrepreneurial skills and starting small business ventures.'
  },
  {
    q: 'How do I get started with Morality Home Care?',
    a: 'Simply contact us via phone, email, or the referral form on our website. Our team will guide you through the onboarding process and connect you with the right supports.'
  }
];

export default function InnovCommunityParticipationPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/ndis-sil-providers-perth.jpg" alt="NDIS Innovative Community Participation" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0116</span>
          <h1 className={styles.heroTitle}>Innovative Community Participation</h1>
          <p className={styles.heroSub}>
            Supporting NDIS participants to discover their talents, connect with their communities, and live an inclusive, independent life across Adelaide and South Australia.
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
          <h2 className={styles.introHeading}>What is Innovative Community Participation (0116)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>&quot;0116 — Innovative Community Participation&quot;</strong> is designed to support NDIS participants in various innovative and creative ways, allowing them to connect with their communities and enhance their overall well-being.
          </p>
          <p className={styles.introPara}>
            This registration group recognises the importance of promoting social inclusion, independence, and active participation for individuals with disabilities. At Morality Home Care, we deliver these supports with a person-centred approach — keeping your goals, comfort, and dignity at the heart of everything we do.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0116</h2>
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
              <h2 className={styles.sectionHeading}>Benefits of NDIS Registration Group 0116</h2>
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
              <img src="/images/ndis-plan-management.jpg" alt="NDIS Community Support" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Ready to Experience Community Participation?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discuss how our Innovative Community Participation services can support your NDIS journey.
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
