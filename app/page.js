import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Process from '@/components/Process';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main>
      <div className="nav-wrapper">
        <header className="nav-glass">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Link href="/" style={{ fontWeight: '800', fontSize: '1.25rem', letterSpacing: '-0.02em', paddingLeft: '8px' }}>
              Jai<span style={{ color: 'var(--accent-primary)' }}>.</span>
            </Link>
            <nav className="desktop-nav" style={{ display: 'flex', gap: '32px', fontWeight: '500', fontSize: '0.95rem' }}>
              <a href="#projects" style={{ color: 'var(--text-secondary)' }}>Work</a>
              <a href="#services" style={{ color: 'var(--text-secondary)' }}>Services</a>
              <a href="#about" style={{ color: 'var(--text-secondary)' }}>About</a>
            </nav>
            <a href="#contact" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
              Let's Talk
            </a>
          </div>
        </header>
      </div>

      <Hero />
      <TrustStrip />
      <Projects />
      <Services />
      <Process />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
