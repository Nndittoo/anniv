import React, { useRef, useState } from 'react';
import { LOVE_JAR_NOTES } from '../data/memories';
import { useReveal } from '../hooks/useScrollProgress';
import { LoveJarSVG } from './ScrapbookArtwork';

export function CreativeWidgetsSection() {
  const sectionRef = useRef(null);
  const visible = useReveal(sectionRef, 0.1);

  // 1. Love Jar state
  const [jarShaking, setJarShaking] = useState(false);
  const [jarIndex, setJarIndex] = useState(0);
  const [jarOpenedOnce, setJarOpenedOnce] = useState(false);

  const handlePickNote = () => {
    setJarShaking(true);
    setJarOpenedOnce(true);
    setJarIndex((prev) => {
      let next = Math.floor(Math.random() * LOVE_JAR_NOTES.length);
      if (next === prev) next = (prev + 1) % LOVE_JAR_NOTES.length;
      return next;
    });
    window.setTimeout(() => setJarShaking(false), 450);
  };

  // 2. Claimable Coupons state (persisted in localStorage)
  const [claimedIds, setClaimedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anniv_claimed_coupons') || '[]');
    } catch {
      return [];
    }
  });

  const toggleCoupon = (id) => {
    setClaimedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('anniv_claimed_coupons', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };


  return (
    <section id="widget" ref={sectionRef} className="section-pad">
      <div className={`container reveal-card ${visible ? 'is-visible' : ''}`}>
        <div className="">
          {/* Widget 1: Love Jar */}
          <div className="paper-card widget-box">
            <div className="washi-tape washi-pink" />
            <h3 className="font-display" style={{ margin: '0.2rem 0 0.35rem', fontSize: '1.25rem' }}>
              🫙 Toples Alasan Sayang
            </h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
              Klik toplesnya sayang, di dalam toples ini ada beberapa hal yang aku suka sama sayang.
            </p>

            <button
              type="button"
              className={`jar-button ${jarShaking ? 'is-shaking' : ''}`}
              onClick={handlePickNote}
              aria-label="Kocok toples untuk ambil pesan acak"
            >
              <LoveJarSVG />
            </button>

            <div
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '12px',
                background: 'var(--butter-soft)',
                border: '1.5px dashed rgba(191,139,44,0.45)',
                minHeight: '88px',
                display: 'grid',
                placeItems: 'center',
                textAlign: 'center',
              }}
            >
              <p className="font-hand" style={{ margin: 0, fontSize: '1.35rem', lineHeight: 1.3 }}>
                {jarOpenedOnce
                  ? `"${LOVE_JAR_NOTES[jarIndex]}"`
                  : 'Klik toples di atas buat ambil catatan pertamamu ✨'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
