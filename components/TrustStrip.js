"use client";
import styles from './TrustStrip.module.css';

export default function TrustStrip() {
  return (
    <div className={styles.trustStrip}>
      <div className={`container ${styles.stripContainer}`}>
        <div className={styles.item}>
          <span className={styles.icon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </span>
          <div>
            <div className={styles.label}>Lightning Fast</div>
            <div className={styles.sublabel}>Optimized performance</div>
          </div>
        </div>
        
        <div className={styles.divider}></div>
        
        <div className={styles.item}>
          <span className={styles.icon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </span>
          <div>
            <div className={styles.label}>Secure & Reliable</div>
            <div className={styles.sublabel}>Built with best practices</div>
          </div>
        </div>
        
        <div className={styles.divider}></div>
        
        <div className={styles.item}>
          <span className={styles.icon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
          </span>
          <div>
            <div className={styles.label}>User-Centric</div>
            <div className={styles.sublabel}>Focus on conversions</div>
          </div>
        </div>
      </div>
    </div>
  );
}
