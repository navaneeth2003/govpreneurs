import React from 'react';
import { LayoutDashboard, Search, FileSignature, Briefcase, Settings } from 'lucide-react';
import styles from '../styles/GlobalSidebar.module.css';

export default function GlobalSidebar() {
  return (
    <nav className={styles.sidebar}>
      <div className={styles.logoWrapper} title="GovPreneurs">
        <div className={styles.logo}>
          <img src="/logo.png" className={styles.logoImg} alt="GovPreneurs Logo" />
          <span className={styles.logoText}>GovPreneurs</span>
        </div>
      </div>

      <div className={styles.navLinks}>
        <button className={styles.navBtn} title="Dashboard">
          <LayoutDashboard size={20} />
          <span className={styles.navText}>Dashboard</span>
        </button>
        <button className={styles.navBtn} title="Opportunities">
          <Search size={20} />
          <span className={styles.navText}>Opportunities</span>
        </button>
        <button className={`${styles.navBtn} ${styles.active}`} title="Proposal Builder">
          <FileSignature size={20} />
          <span className={styles.navText}>Proposal Builder</span>
        </button>
        <button className={styles.navBtn} title="My Business">
          <Briefcase size={20} />
          <span className={styles.navText}>My Business</span>
        </button>
      </div>

      <div className={styles.bottomLinks}>
        <button className={styles.navBtn} title="Settings">
          <Settings size={20} />
          <span className={styles.navText}>Settings</span>
        </button>
        <button className={styles.navBtnAvatar} title="John Doe">
          <div className={styles.avatar}>JD</div>
          <span className={styles.navText}>John Doe</span>
        </button>
      </div>
    </nav>
  );
}
