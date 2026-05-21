import Image from 'next/image';
import Link from 'next/link';
import styles from './Projects.module.css';
import FadeIn from './FadeIn';

const projects = [
  {
    id: 1,
    title: 'J C Builders & Construction',
    description: 'High-performance, luxury construction company website engineered for maximum speed, featuring physics-based parallax animations and flawless Core Web Vitals.',
    image: '/projects/jcbuilders.png',
    link: 'https://jc-bulider.vercel.app',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Formspree']
  },
  {
    id: 2,
    title: 'LinkedIn Consulting Landing Page',
    description: 'High-conversion, premium SaaS-style landing page designed to capture leads for a personal branding service.',
    image: '/projects/linkedin.png',
    link: 'https://linkedin-growth-landing.vercel.app',
    tags: ['Next.js', 'Tailwind CSS', 'Lead Gen']
  },
  {
    id: 3,
    title: 'Tasteen Restaurant',
    description: 'Modern, responsive restaurant website with a focus on visual appeal, menu presentation, and fast loading.',
    image: '/projects/tasteen.png',
    link: 'https://tasteen-restuarant.vercel.app',
    tags: ['HTML/CSS', 'JavaScript', 'UI/UX']
  },
  {
    id: 4,
    title: 'Elegance Realty',
    description: 'Luxurious real estate broker website featuring secure lead capture and seamless WhatsApp integration.',
    image: '/projects/elegance.png',
    link: 'https://elegance-realty.vercel.app',
    tags: ['React', 'Node.js', 'Database']
  },
  {
    id: 5,
    title: 'Arnold Plus Gym',
    description: 'Dark-themed, conversion-oriented gym landing page designed for streamlined membership sign-ups.',
    image: '/projects/arnold.png',
    link: 'https://arnold-plus.vercel.app',
    tags: ['Vanilla UI', 'Formspree', 'Animations']
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            A selection of recent projects built to drive results. Each website is tailored to the client's specific business goals.
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {projects.map((project, index) => {
            const isFeatured = index === 0;
            return (
              <FadeIn 
                key={project.id} 
                delay={index * 100} 
                className={isFeatured ? styles.featuredWrapper : ''}
              >
                <Link 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`card ${styles.projectCard} ${isFeatured ? styles.featuredCard : ''}`}
                >
                  <div className={styles.imageWrapper}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={project.image} alt={project.title} className={styles.image} />
                  </div>
                  <div className={styles.content}>
                    <div className={styles.header}>
                      <h3 className={styles.title}>{project.title}</h3>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.arrowIcon}>
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </div>
                    <p className={styles.description}>{project.description}</p>
                    <div className={styles.tags}>
                      {project.tags.map((tag, i) => (
                        <span key={i} className={styles.tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
