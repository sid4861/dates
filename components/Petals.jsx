'use client';
import { useEffect, useRef } from 'react';
import styles from './Petals.module.css';

export default function Petals() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const petals = [];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('div');
      p.className = styles.petal;
      const dur = 9 + Math.random() * 14;
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = dur.toFixed(1) + 's';
      p.style.animationDelay = (-Math.random() * dur).toFixed(1) + 's';
      p.style.transform = `scale(${(0.7 + Math.random() * 0.9).toFixed(2)})`;
      p.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
      container.appendChild(p);
      petals.push(p);
    }
    return () => petals.forEach(p => p.remove());
  }, []);

  return <div ref={containerRef} aria-hidden="true" />;
}
