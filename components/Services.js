import styles from './Services.module.css';
import FadeIn from './FadeIn';

const services = [
  {
    title: 'Landing Pages',
    description: 'High-converting, single-page websites designed specifically to capture leads, sell products, or promote services effectively.',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  },
  {
    title: 'Business Websites',
    description: 'Professional multi-page websites that establish trust, showcase your brand, and serve as your digital storefront.',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
  },
  {
    title: 'Website Redesign',
    description: 'Modernize your existing website with a fresh, conversion-focused design that improves user experience and performance.',
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-9.21l-3.25 3.25"/></svg>
  }
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">My Services</h2>
          <p className="section-subtitle">
            Specialized web development services tailored for consultants, local businesses, and agencies.
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className={`card ${styles.serviceCard}`}>
                <div className={styles.iconWrapper}>
                  {service.icon}
                </div>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.description}>{service.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
