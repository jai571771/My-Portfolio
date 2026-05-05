import styles from './Testimonials.module.css';
import FadeIn from './FadeIn';

const testimonials = [
  {
    quote: "Jai built our business website incredibly fast. The design is clean, professional, and we've seen a noticeable increase in client inquiries since the launch.",
    name: "Client Name",
    role: "Business Owner"
  },
  {
    quote: "He understood exactly what we needed for our landing page. The conversion rate has doubled, and the whole process was seamless from start to finish.",
    name: "Client Name",
    role: "Marketing Consultant"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Client Feedback</h2>
          <p className="section-subtitle">
            Don't just take my word for it. Here's what my clients have to say about working with me.
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className={`card ${styles.testimonialCard}`}>
                <div className={styles.stars}>
                  ★★★★★
                </div>
                <p className={styles.quote}>"{testimonial.quote}"</p>
                <div className={styles.author}>
                  <div className={styles.authorAvatar}></div>
                  <div>
                    <h4 className={styles.authorName}>{testimonial.name}</h4>
                    <p className={styles.authorRole}>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
