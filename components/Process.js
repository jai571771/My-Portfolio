import styles from './Process.module.css';
import FadeIn from './FadeIn';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We start by understanding your business goals, target audience, and specific requirements to ensure alignment.'
  },
  {
    number: '02',
    title: 'Planning',
    description: 'I create a strategic layout and design plan focusing on user experience and lead conversion paths.'
  },
  {
    number: '03',
    title: 'Build',
    description: 'Development begins using modern, fast technologies. You get regular updates and previews.'
  },
  {
    number: '04',
    title: 'Launch',
    description: 'After rigorous testing, we launch the site. I ensure everything runs smoothly and is optimized for SEO.'
  }
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">My Process</h2>
          <p className="section-subtitle">
            A streamlined, transparent 4-step process to get your business online quickly and effectively.
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {steps.map((step, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className={`card ${styles.step}`}>
                <div className={styles.number}>{step.number}</div>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.description}>{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
