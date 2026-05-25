'use client';
import { useEffect, useRef } from 'react';
import styles from './PixelCats.module.css';

const CAT_PALETTES = [
  { fur: '#ffffff', fur2: '#ffd7e6', ear: '#ffb3d1', eye: '#3a1c2e', blush: '#ffb3cf', bow: '#ff4f9a' },
  { fur: '#fff1c2', fur2: '#ffe28a', ear: '#ffc55c', eye: '#3a1c2e', blush: '#ffb3cf', bow: '#ff7fb5' },
  { fur: '#d6c3ff', fur2: '#b69cff', ear: '#9a7dff', eye: '#2b1e4a', blush: '#ffb3cf', bow: '#ff4f9a' },
  { fur: '#c8f1de', fur2: '#9fe3c4', ear: '#7fd3ad', eye: '#1f3a30', blush: '#ffb3cf', bow: '#ff7fb5' },
  { fur: '#ffd1b0', fur2: '#ffb88a', ear: '#ff9d68', eye: '#3a1c2e', blush: '#ffb3cf', bow: '#ff4f9a' },
];

const MAP = [
  "..P.....P.......",
  ".PEP...PEP......",
  ".PPP.PPPPP....RR",
  ".PPPPPDPPPP..RRR",
  ".PYPPPPPYP...RR.",
  ".PPPPPPPPP......",
  "..PBPPPBPP......",
  "..PPPPPPPPP.....",
  "..P.PPPPP.P.....",
  "..P.P...P.P.....",
  "....P...P.......",
  "................",
];

function makeCatSVG(p) {
  const colors = { P: p.fur, D: p.fur2, E: p.ear, Y: p.eye, B: p.blush, R: p.bow };
  let rects = '';
  for (let y = 0; y < MAP.length; y++) {
    for (let x = 0; x < MAP[y].length; x++) {
      const c = MAP[y][x];
      if (c === '.') continue;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[c] || p.fur}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 12" shape-rendering="crispEdges">${rects}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function spawnCats(track, count, slow) {
  track.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const cat = document.createElement('div');
    const reverse = Math.random() < 0.45;
    cat.className = styles.cat + (reverse ? ' ' + styles.reverse : '');
    const dur = (slow ? 22 : 14) + Math.random() * 14;
    cat.style.animationDuration = dur.toFixed(1) + 's';
    cat.style.animationDelay = (-Math.random() * dur).toFixed(1) + 's';
    cat.style.bottom = Math.random() * 8 + 'px';

    const palette = CAT_PALETTES[Math.floor(Math.random() * CAT_PALETTES.length)];
    const img = document.createElement('img');
    img.className = styles.body;
    img.alt = '';
    img.src = makeCatSVG(palette);
    img.style.animationDuration = (0.30 + Math.random() * 0.2).toFixed(2) + 's';
    cat.appendChild(img);
    track.appendChild(cat);
  }
}

export default function PixelCats() {
  const topRef = useRef(null);
  const botRef = useRef(null);

  useEffect(() => {
    if (topRef.current) spawnCats(topRef.current, 2, true);
    if (botRef.current) spawnCats(botRef.current, 5, false);
  }, []);

  return (
    <>
      <div ref={topRef} className={`${styles.track} ${styles.top}`} aria-hidden="true" />
      <div ref={botRef} className={styles.track} aria-hidden="true" />
    </>
  );
}
