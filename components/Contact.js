"use client";
import { useState } from 'react';
import styles from './Contact.module.css';
import FadeIn from './FadeIn';

export default function Contact() {
  const whatsappNumber = "917397417118";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formspree.io/f/xykowpvo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // clear form
      } else {
        const data = await response.json();
        if (Object.hasOwn(data, 'errors')) {
          setErrorMessage(data.errors.map(error => error.message).join(", "));
        } else {
          setErrorMessage("Oops! There was a problem submitting your form");
        }
        setStatus('error');
      }
    } catch (error) {
      setErrorMessage("Oops! There was a problem submitting your form");
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className="container">
        <div className={styles.contactContainer}>
          <FadeIn delay={0}>
            <div className={styles.contactInfo}>
              <h2 className={styles.title}>Let's discuss your project.</h2>
              <p className={styles.description}>
                Ready to upgrade your web presence? Send me a message or reach out directly on WhatsApp. I typically reply within a few hours.
              </p>
              
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.whatsappCard}>
                <div className={styles.whatsappIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </div>
                <div>
                  <h4 className={styles.whatsappTitle}>Chat on WhatsApp</h4>
                  <p className={styles.whatsappNumber}>+91 73974 17118</p>
                </div>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className={`card ${styles.formCard}`}>
              {status === 'success' ? (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out, {formData.name || 'there'}. I'll get back to you shortly.</p>
                  <button onClick={() => setStatus('idle')} className="btn-secondary" style={{ marginTop: '16px' }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  {status === 'error' && (
                    <div className={styles.errorMessage}>
                      {errorMessage}
                    </div>
                  )}
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className={styles.input} 
                      placeholder="John Doe" 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'submitting'}
                      suppressHydrationWarning={true}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className={styles.input} 
                      placeholder="john@example.com" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'submitting'}
                      suppressHydrationWarning={true}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>Message</label>
                    <textarea 
                      id="message" 
                      className={styles.textarea} 
                      placeholder="Tell me about your project..." 
                      required
                      value={formData.message}
                      onChange={handleChange}
                      disabled={status === 'submitting'}
                      suppressHydrationWarning={true}
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className={`btn-primary ${styles.submitBtn} ${status === 'submitting' ? styles.submitting : ''}`}
                    disabled={status === 'submitting'}
                    suppressHydrationWarning={true}
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
