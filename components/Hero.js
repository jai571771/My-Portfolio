import Link from 'next/link';
import styles from './Hero.module.css';
import FadeIn from './FadeIn';
import FloatingLogos from './FloatingLogos';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <FloatingLogos />
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <FadeIn delay={0}>
            <div className={styles.badge}>
              <span className={styles.badgeDot}></span>
              Available for new projects
            </div>
          </FadeIn>
          
          <FadeIn delay={100}>
            <h1 className={styles.title}>
              I craft digital experiences that <span className={styles.highlight}>drive growth</span>.
            </h1>
          </FadeIn>
          
          <FadeIn delay={200}>
            <p className={styles.subtitle}>
              Elevate your brand with a premium, high-converting website designed to turn your visitors into loyal clients. Fast, scalable, and tailored to your goals.
            </p>
          </FadeIn>
          
          <FadeIn delay={300}>
            <div className={styles.ctaGroup}>
              <a href="#contact" className="btn-primary">
                Start a Project
              </a>
              <a href="#projects" className="btn-secondary">
                View My Work
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
