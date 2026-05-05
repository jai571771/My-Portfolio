import styles from './About.module.css';
import FadeIn from './FadeIn';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className={styles.aboutGrid}>
          <FadeIn delay={0}>
            <div className={styles.content}>
              <div className={styles.tag}>About Me</div>
              <h2 className={styles.title}>Hi, I'm Jai Kishore.</h2>
              <p className={styles.description}>
                I'm a freelance web developer who believes a website should do more than just look pretty—it should actively grow your business.
              </p>
              <p className={styles.description}>
                My approach focuses on clean aesthetics, psychological design principles, and fast performance to turn your visitors into paying clients. Whether you need a simple landing page or a full business website, I build digital assets that work for you 24/7.
              </p>
              
              <div className={styles.statsGrid}>
                <div className={`card ${styles.statCard}`}>
                  <div className={styles.statNumber}>100<span className={styles.statAccent}>%</span></div>
                  <div className={styles.statLabel}>Client Satisfaction</div>
                </div>
                <div className={`card ${styles.statCard}`}>
                  <div className={styles.statNumber}>Fast</div>
                  <div className={styles.statLabel}>Delivery Times</div>
                </div>
                <div className={`card ${styles.statCard}`}>
                  <div className={styles.statNumber}>ROI</div>
                  <div className={styles.statLabel}>Focused Design</div>
                </div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={200}>
            <div className={styles.imageWrapper}>
              <div className={styles.profileImageContainer}>
                <Image 
                  src="/profile.jpg" 
                  alt="Jai Kishore" 
                  fill
                  sizes="(max-width: 992px) 100vw, 450px"
                  style={{ objectFit: 'cover' }}
                  className={styles.profileImage}
                />
              </div>
              <div className={styles.decorationCircle}></div>
              <div className={styles.decorationDots}></div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
