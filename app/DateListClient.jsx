'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './DateListClient.module.css';
import DateCard from '@/components/DateCard';
import AddModal from '@/components/AddModal';
import PixelCats from '@/components/PixelCats';
import Petals from '@/components/Petals';

const TONES = ['t-pink', 't-mint', 't-lemon', 't-sky', 't-lilac'];

export default function DateListClient() {
  const [dates, setDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ideaPool, setIdeaPool] = useState([]);
  const [currentIdea, setCurrentIdea] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [burst, setBurst] = useState(false);

  // Load dates from API
  useEffect(() => {
    fetch('/api/dates')
      .then(r => r.json())
      .then(data => { setDates(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Load idea pool from JSON
  useEffect(() => {
    fetch('/date_ideas.json')
      .then(r => r.json())
      .then(data => setIdeaPool(data.ideas || []))
      .catch(() => setIdeaPool([
        { title: 'Sakura picnic',      emoji: '🌸', desc: 'Pack onigiri and find a tree to sit under.' },
        { title: 'Cat café visit',     emoji: '🐱', desc: 'One hour. Many cats. Zero responsibilities.' },
        { title: 'Bake strawberry shortcake', emoji: '🍰', desc: 'Fluffy sponge, fresh strawberries, cream peaks.' },
      ]));
  }, []);

  const pickIdea = useCallback(() => {
    if (!ideaPool.length) return null;
    const existingTitles = new Set(dates.map(d => d.title.toLowerCase()));
    const fresh = ideaPool.filter(i => !existingTitles.has(i.title.toLowerCase()));
    const source = fresh.length ? fresh : ideaPool;
    let pick = source[Math.floor(Math.random() * source.length)];
    if (currentIdea && source.length > 1) {
      let tries = 0;
      while (pick.title === currentIdea.title && tries < 8) {
        pick = source[Math.floor(Math.random() * source.length)];
        tries++;
      }
    }
    return pick;
  }, [ideaPool, dates, currentIdea]);

  const handleAddClick = () => {
    const idea = pickIdea();
    if (idea) { setCurrentIdea(idea); setShowModal(true); }
  };

  const handleReroll = () => {
    const idea = pickIdea();
    if (idea) setCurrentIdea(idea);
  };

  const handleConfirm = async () => {
    if (!currentIdea) return;
    const tone = TONES[dates.length % TONES.length];
    const body = { title: currentIdea.title, emoji: currentIdea.emoji, desc: currentIdea.desc, tone, due: 'NEW ★' };
    const res = await fetch('/api/dates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const saved = await res.json();
    setDates(prev => [...prev, saved]);
    setShowModal(false);
    setBurst(true);
    setTimeout(() => setBurst(false), 100);
  };

  const handleRemove = async (id) => {
    await fetch(`/api/dates/${id}`, { method: 'DELETE' });
    setDates(prev => prev.filter(d => d._id !== id));
  };

  return (
    <>
      <PixelCats />
      <Petals key={burst ? 'burst' : 'normal'} burst={burst} />

      <div className={styles.wrap}>
        <header className={styles.hero}>
          <span className={styles.floatHeart} style={{ left: '6%', top: 30 }}>♥</span>
          <span className={styles.floatHeart} style={{ right: '8%', top: 60, animationDelay: '1.2s' }}>♡</span>
          <span className={styles.floatHeart} style={{ left: '14%', top: 120, animationDelay: '.6s', fontSize: 16 }}>♥</span>

          <span className={styles.stamp}>★ DATE LIST ★</span>
          <h1 className={styles.greet}>
            <span className={styles.jp}>こんにちは</span>
            Konnichiwa, Snigdha!
          </h1>
          <p className={styles.subtitle}>Your little book of dates due ✿ &nbsp;tap a card or roll a new idea below.</p>
        </header>

        <section className={styles.listSection}>
          <div className={styles.listHead}>
            <h2 className={styles.listTitle}>♡ &nbsp;Dates due</h2>
            <span className={styles.badge}>{loading ? '...' : `${dates.length} PLANNED`}</span>
          </div>

          {loading ? (
            <p className={styles.loadingText}>Loading dates… 🌸</p>
          ) : (
            <ul className={styles.dateList}>
              {dates.map(d => (
                <DateCard key={d._id} date={d} onRemove={handleRemove} />
              ))}
            </ul>
          )}

          <div className={styles.addRow}>
            <button className={styles.addBtn} onClick={handleAddClick}>
              <span className={styles.heart} aria-hidden="true" />
              Add a date idea
            </button>
          </div>
        </section>

        <p className={styles.foot}>
          <span className={styles.pixel}>MADE WITH ♥ FOR SNIGDHA</span><br />
          tap the × on a card to remove it.
        </p>
      </div>

      {showModal && (
        <AddModal
          idea={currentIdea}
          onConfirm={handleConfirm}
          onCancel={() => setShowModal(false)}
          onReroll={handleReroll}
        />
      )}
    </>
  );
}
