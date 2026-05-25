import styles from './DateCard.module.css';

export default function DateCard({ date, onRemove }) {
  return (
    <li className={`${styles.card} ${styles[date.tone] || ''}`}>
      <div className={styles.emoji}>{date.emoji || '🌸'}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{date.title}</h3>
        <p className={styles.desc}>{date.desc}</p>
        {date.due && <span className={styles.due}>★ {date.due}</span>}
      </div>
      <button
        className={styles.remove}
        aria-label="Remove date"
        onClick={() => onRemove(date._id)}
      >
        ✕
      </button>
    </li>
  );
}
