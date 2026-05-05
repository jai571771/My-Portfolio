import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: 'var(--bg-card)', 
      color: 'var(--text-secondary)',
      padding: 'var(--spacing-5) 0',
      textAlign: 'center',
      borderTop: '1px solid var(--border-light)'
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-4)', fontSize: '0.95rem', marginBottom: 'var(--spacing-3)', fontWeight: '500' }}>
          <a href="#projects" style={{ color: 'var(--text-primary)' }}>Projects</a>
          <a href="#services" style={{ color: 'var(--text-primary)' }}>Services</a>
          <a href="#about" style={{ color: 'var(--text-primary)' }}>About</a>
          <a href="#contact" style={{ color: 'var(--text-primary)' }}>Contact</a>
        </div>
        <p style={{ fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} Jai Kishore. Crafted with Next.js.
        </p>
      </div>
    </footer>
  );
}
