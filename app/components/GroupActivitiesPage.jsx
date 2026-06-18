import styles from './GroupActivitiesPage.module.css';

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
    title: 'Recreational Activities',
    desc: 'This may include art classes, sports, outdoor adventures, cooking classes, and more. These activities are not only fun but also provide opportunities for skill development and social interaction.'
  },
  {
    title: 'Educational Workshops',
    desc: 'Structured learning programs covering a wide range of topics — from literacy and numeracy to digital skills and vocational training — helping participants build knowledge and confidence in a supportive group setting.'
  },
  {
    title: 'Community Engagement Programs',
    desc: 'Guided group activities that connect participants with their local community — including volunteering, local excursions, and civic participation — fostering a genuine sense of belonging and purpose.'
  },
  {
    title: 'Cultural and Arts Activities',
    desc: 'Creative programs such as music, dance, painting, drama, and cultural celebrations that allow participants to express themselves, celebrate diversity, and develop new creative interests alongside peers.'
  },
  {
    title: 'Therapeutic Group Sessions',
    desc: 'Facilitated sessions led by qualified practitioners that support emotional regulation, social confidence, mindfulness, and well-being — delivered in a safe, encouraging group environment.'
  },
  {
    title: 'Life Skills Training',
    desc: 'Practical group-based programs focused on building everyday skills — including cooking, budgeting, communication, and self-care — preparing participants for greater independence and community participation.'
  }
];

const participantBenefits = [
  {
    title: 'Enhanced Social Inclusion',
    desc: 'Engaging in group activities helps participants build friendships, develop social skills, and reduce feelings of isolation.'
  },
  {
    title: 'Skill Development',
    desc: 'Group settings provide a natural environment to practise and build on practical, social, and creative skills through peer interaction and guided support.'
  },
  {
    title: 'Diverse Experiences',
    desc: 'Participants gain access to a wide variety of activities and experiences they may not otherwise encounter, broadening their horizons and enriching their lives.'
  },
  {
    title: 'Structured Programs',
    desc: 'Consistent, well-planned group schedules provide routine and predictability, which can be especially beneficial for participants who thrive with structure and clear expectations.'
  }
];

const providerBenefits = [
  {
    title: 'Opportunities for Collaboration',
    desc: 'Group activities create space for multi-disciplinary teams and community partners to collaborate, delivering richer, more impactful support outcomes.'
  },
  {
    title: 'Fulfilling Work',
    desc: 'Support workers gain deep satisfaction from helping participants grow, connect, and achieve their goals in a dynamic group environment.'
  },
  {
    title: 'Positive Community Impact',
    desc: 'Contributing to the social inclusion and well-being of individuals with disabilities can have a positive impact on the community at large.'
  },
  {
    title: 'Structured Programs',
    desc: 'Well-defined group programs allow service providers to deliver efficient, high-quality, and scalable supports that align with NDIS objectives and participant goals.'
  }
];

const whyUs = [
  {
    title: 'Registered NDIS Provider in Adelaide',
    desc: 'Morality Home Care is a registered NDIS provider delivering group activities across Adelaide and South Australia with full compliance and care.'
  },
  {
    title: 'Experienced and Qualified Team',
    desc: 'Our support workers and facilitators are trained in disability support, group facilitation, and person-centred practices to ensure every session is safe and enriching.'
  },
  {
    title: 'Inclusive and Welcoming Environment',
    desc: 'We create spaces where every participant feels valued, respected, and included — regardless of disability type, background, or ability level.'
  },
  {
    title: 'Tailored to Your NDIS Goals',
    desc: 'Each group activity program is aligned with participant NDIS plans and individual goals, ensuring every session contributes meaningfully to their growth and independence.'
  }
];

const faqs = [
  {
    q: 'What is NDIS Registration Group 0136?',
    a: 'Registration Group 0136 — Group and Centre Based Activities covers funded supports for NDIS participants to engage in group activities designed to build social skills, provide diverse experiences, and promote community participation.'
  },
  {
    q: 'How many participants are typically in a group?',
    a: 'Group sizes vary depending on the activity and participant needs. We maintain appropriate ratios to ensure every participant receives adequate support and attention during sessions.'
  },
  {
    q: 'Can I use my Core Supports funding for Group Activities?',
    a: 'Yes. NDIS Group and Centre Based Activities (0136) are typically funded under the Core Supports — Assistance with Social, Economic and Community Participation budget. Contact us to review your plan and confirm your available funding.'
  },
  {
    q: 'How do I get started with Morality Home Care?',
    a: 'Simply contact us via phone, email, or the referral form on our website. Our friendly team will guide you through the onboarding process and match you with the right group activities for your goals and interests.'
  }
];

export default function GroupActivitiesPage() {
  return (
    <main className={styles.main}>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img src="/images/innovative-community.png" alt="NDIS Group Activities" className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className={styles.codeTag}>NDIS Registration Group 0136</span>
          <h1 className={styles.heroTitle}>Group &amp; Centre Based Activities</h1>
          <p className={styles.heroSub}>
            Connecting NDIS participants through enriching group programs — building social skills, fostering friendships, and creating meaningful community experiences across Adelaide and South Australia.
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
          <h2 className={styles.introHeading}>What is Group &amp; Centre Based Activities (0136)?</h2>
          <p className={styles.introPara}>
            NDIS Registration Group <strong>&quot;0136 — Group and Centre Based Activities&quot;</strong> provides funded supports for NDIS participants to take part in purposeful group programs and centre-based activities. These supports are designed to build social connections, develop life skills, and promote active participation in community life.
          </p>
          <p className={styles.introPara}>
            Group activities offer a unique and powerful opportunity for individuals with disabilities to connect with others in a structured, supportive environment. At Morality Home Care, we facilitate a diverse range of group programs — all carefully designed to be inclusive, engaging, and aligned with your personal NDIS goals.
          </p>
        </div>
      </section>

      {/* ── Services Covered ── */}
      <section className={styles.servicesSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Services Covered</div>
          <h2 className={styles.sectionHeading}>Services Covered under NDIS Registration Group 0136</h2>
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

      {/* ── Benefits Two-Column ── */}
      <section className={styles.benefitsSection}>
        <div className={styles.inner}>
          <div className={styles.introBadge}>Benefits</div>
          <h2 className={styles.sectionHeading}>Benefits of NDIS Registration Group 0136</h2>
          <div className={styles.benefitsColumns}>

            {/* For Participants */}
            <div className={styles.benefitGroup}>
              <div className={styles.benefitGroupLabel}>
                <span className={styles.groupDot} />
                For Participants
              </div>
              <ul className={styles.benefitList}>
                {participantBenefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <CheckIcon />
                    <div>
                      <strong className={styles.benefitItemTitle}>{b.title}</strong>
                      <span className={styles.benefitItemDesc}>{b.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Service Providers */}
            <div className={styles.benefitGroup}>
              <div className={styles.benefitGroupLabel}>
                <span className={styles.groupDot} />
                For Service Providers
              </div>
              <ul className={styles.benefitList}>
                {providerBenefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <CheckIcon />
                    <div>
                      <strong className={styles.benefitItemTitle}>{b.title}</strong>
                      <span className={styles.benefitItemDesc}>{b.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className={styles.whySection}>
        <div className={styles.inner}>
          <div className={styles.whySplit}>
            <div className={styles.whyText}>
              <div className={styles.introBadge}>Why Choose Us</div>
              <h2 className={styles.sectionHeading}>Why Choose Morality Home Care for Group Activities?</h2>
              <ul className={styles.whyList}>
                {whyUs.map((w, i) => (
                  <li key={i} className={styles.whyItem}>
                    <CheckIcon />
                    <div>
                      <strong className={styles.whyItemTitle}>{w.title}</strong>
                      <span>{w.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="/referral-form/" className={styles.btnPrimary}>Get Started Today</a>
            </div>
            <div className={styles.whyImg}>
              <div className={styles.imgDecCircle} />
              <img src="/images/ndis-plan-management.jpg" alt="NDIS Group Support Worker" className={styles.roundImg} />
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
          <h2 className={styles.ctaTitle}>Ready to Join a Supportive Group Program?</h2>
          <p className={styles.ctaText}>
            Contact Morality Home Care today to discover our Group &amp; Centre Based Activities and find the right programs to support your NDIS journey and community goals.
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
