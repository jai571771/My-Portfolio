"use client";
import styles from './FloatingLogos.module.css';
import { FaReact, FaNodeJs, FaFigma } from 'react-icons/fa';
import { TbBrandNextjs } from 'react-icons/tb';
import { SiOpenai, SiTailwindcss } from 'react-icons/si';
import { useEffect, useState } from 'react';

export default function FloatingLogos() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <div className={styles.container}>
      <div className={`${styles.logo} ${styles.float1}`} style={{ top: '15%', left: '10%', fontSize: '6rem' }}>
        <FaReact />
      </div>
      <div className={`${styles.logo} ${styles.float2}`} style={{ top: '25%', right: '15%', fontSize: '5rem' }}>
        <TbBrandNextjs />
      </div>
      <div className={`${styles.logo} ${styles.float3}`} style={{ top: '55%', left: '8%', fontSize: '7rem' }}>
        <FaNodeJs />
      </div>
      <div className={`${styles.logo} ${styles.float4}`} style={{ top: '65%', right: '10%', fontSize: '6rem' }}>
        <SiTailwindcss />
      </div>
      <div className={`${styles.logo} ${styles.float5}`} style={{ top: '80%', left: '25%', fontSize: '4.5rem' }}>
        <FaFigma />
      </div>
      <div className={`${styles.logo} ${styles.float6}`} style={{ top: '75%', right: '25%', fontSize: '5rem' }}>
        <SiOpenai />
      </div>
    </div>
  );
}
