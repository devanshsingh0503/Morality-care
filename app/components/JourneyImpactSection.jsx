'use client';

import { useState } from 'react';
import styles from './JourneyImpactSection.module.css';
import SlideIn from './SlideIn';

export default function JourneyImpactSection() {
  const [formData, setFormData] = useState({
    role: 'I am a participant',
    objective: 'Get started with my NDIS',
    fullName: '',
    phone: '',
    email: '',
    suburb: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your inquiry has been submitted.');
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Left Column: Form */}
        <SlideIn direction="left" duration="0.7s">
        <div className={styles.formCol}>
          <h2 className={styles.formTitle}>Get started with your NDIS journey!</h2>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Please select one of the following *</label>
                <select name="role" value={formData.role} onChange={handleChange} className={styles.select} required>
                  <option value="I am a participant">I am a participant</option>
                  <option value="I am a family member/carer">I am a family member/carer</option>
                  <option value="I am a support coordinator">I am a support coordinator</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>I would like to *</label>
                <select name="objective" value={formData.objective} onChange={handleChange} className={styles.select} required>
                  <option value="Get started with my NDIS">Get started with my NDIS</option>
                  <option value="Learn more about services">Learn more about services</option>
                  <option value="Request a callback">Request a callback</option>
                </select>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>Phone No *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>Suburb *</label>
                <input
                  type="text"
                  name="suburb"
                  value={formData.suburb}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Submit Now
            </button>
          </form>
        </div>
        </SlideIn>

        {/* Right Column: Impact */}
        <SlideIn direction="right" duration="0.7s" delay="0.1s">
        <div className={styles.impactCol}>
          <div className={styles.badge}>OUR IMPACT</div>
          <h2 className={styles.heading}>We Transform Lives with Outstanding Support</h2>
          <p className={styles.para}>
            The support services that we offer are impactful. Since these are customised, where the requirements of our clients have already been taken into consideration, you can expect to reach your goals seamlessly. As a trusted and reputable disability service provider in Melbourne, we guarantee your 100% satisfaction and the betterment of your life.
          </p>
          
          <a href="/contact/" className={styles.contactBtn}>
            CONTACT US NOW
          </a>

          {/* NDIS Circular Badge */}
          <div className={styles.ndisBadge}>
            <div className={styles.ndisBadgeInner}>
              <span className={styles.ndisBadgeSub}>We support the</span>
              <span className={styles.ndisBadgeMain}>ndis</span>
            </div>
          </div>
        </div>
        </SlideIn>
      </div>
    </section>
  );
}
