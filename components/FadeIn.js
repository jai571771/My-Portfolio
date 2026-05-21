"use client";
import { useEffect, useRef, useState } from 'react';

export default function FadeIn({ children, delay = 0, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    if (domRef.current) observer.observe(domRef.current);
    
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`animate-fade-in-up ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{
        animationPlayState: isVisible ? 'running' : 'paused',
        animationDelay: `${delay}ms`,
        opacity: 0
      }}
    >
      {children}
    </div>
  );
}
