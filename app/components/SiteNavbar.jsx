'use client';

import { useState } from 'react';
import styles from './SiteNavbar.module.css';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us/' },
  {
    label: 'NDIS Services',
    href: '/services/',
    hasMenu: true,
    subItems: [
      { label: 'Accommodation/Tenancy (0101)', href: '/services/accommodation-tenancy' },
      { label: 'Assist Access/Maintain Employment (0102)', href: '/services/assist-access-maintain-employment' },
      { label: 'Assist-Life Stage Transition (0106)', href: '/services/assist-life-stage-transition' },
      { label: 'Assist-Personal Activities (0107)', href: '/services/assist-personal-activities' },
      { label: 'Assist-Travel/Transport (0108)', href: '/services/assist-travel-transport' },
      { label: 'Daily Tasks/Shared Living (0115)', href: '/services/daily-tasks-shared-living' },
      { label: 'Innov Community Participation (0116)', href: '/services/innov-community-participation' },
      { label: 'Development-Life Skills (0117)', href: '/services/development-life-skills' },
      { label: 'Household Tasks (0120)', href: '/services/household-tasks' },
      { label: 'Participate Community (0125)', href: '/services/participate-community' },
      { label: 'Group/Centre Activities (0136)', href: '/services/group-activities' }
    ]
  },
  { label: 'NDIS Information', href: '/#ndis-information' },
  { label: 'Referral Form', href: '/referral-form/' },
];

export default function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.topStrip} />
      <div className={styles.navbar}>
        <a className={styles.logoPanel} href="/" aria-label="Home">
          <img src="/images/morality-logo.png" alt="Morality Home Care" className={styles.logoImage} />
        </a>

        <div className={`${styles.navArea} ${menuOpen ? styles.navAreaOpen : ''}`}>
          <nav className={styles.navLinks} aria-label="Primary navigation">
            {navItems.map((item) => (
              <div key={item.label} className={styles.navItemWrapper}>
                <a
                  href={item.href}
                  className={styles.navLink}
                  onClick={(e) => {
                    if (item.hasMenu) {
                      e.preventDefault();
                      setServicesOpen(!servicesOpen);
                    } else {
                      setMenuOpen(false);
                    }
                  }}
                >
                  {item.label}
                  {item.hasMenu ? <span className={`${styles.chevron} ${servicesOpen ? styles.chevronOpen : ''}`} aria-hidden="true" /> : null}
                </a>
                {item.subItems && (
                  <div className={`${styles.subMenu} ${servicesOpen ? styles.subMenuOpen : ''}`}>
                    {item.subItems.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className={styles.subNavLink}
                        onClick={() => setMenuOpen(false)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className={styles.navActions}>
            <a className={styles.contactButton} href="/contact/" onClick={() => setMenuOpen(false)}>
              CONTACT US
            </a>
          </div>
        </div>

        <button
          className={`${styles.menuButton} ${menuOpen ? styles.menuButtonActive : ''}`}
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </header>
  );
}
