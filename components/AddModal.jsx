'use client';
import { useEffect } from 'react';
import styles from './AddModal.module.css';

export default function AddModal({ idea, onConfirm, onCancel, onReroll }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onCancel(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onCancel]);

  if (!idea) return null;

  return (
    <div className={styles.veil} role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className={styles.modal}>
        <span className={styles.label}>★ A NEW IDEA ★</span>
        <div className={styles.bigEmoji}>{idea.emoji || '🌸'}</div>
        <h3 className={styles.title}>{idea.title}</h3>
        <p className={styles.desc}>{idea.desc}</p>
        <div className={styles.actions}>
          <button className={`${styles.btn} ${styles.ghost}`} onClick={onCancel}>No thanks</button>
          <button className={`${styles.btn} ${styles.primary}`} onClick={onConfirm}>Add it ♥</button>
        </div>
        <button className={`${styles.btn} ${styles.link}`} onClick={onReroll}>↺ try another idea</button>
      </div>
    </div>
  );
}
