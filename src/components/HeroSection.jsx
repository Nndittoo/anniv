import React, { useEffect, useRef, useState } from 'react';
import { COUPLE_CONFIG } from '../data/memories';
import { useScrollProgressVar } from '../hooks/useScrollProgress';
import { SceneIllustration } from './ScrapbookArtwork';

const STICKER_POOL = ['💖', '🌸', '🍓', '✨', '🧸', '🎀', '🐾', '🌷'];

function computeDuration(fromMs, toMs) {
  const diff = Math.max(0, toMs - fromMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function HeroSection() {
  const sectionRef = useRef(null);
  useScrollProgressVar(sectionRef, { mode: 'pass' });

  const [now, setNow] = useState(() => Date.now());
  const [stickers, setStickers] = useState([]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const startMs = new Date(COUPLE_CONFIG.startDateISO).getTime();
  const annivMs = new Date(COUPLE_CONFIG.anniversaryDateISO).getTime();

  const together = computeDuration(startMs, now);
  const untilAnniv = computeDuration(now, annivMs);
  const isAnnivReached = now >= annivMs;

  const handleAddSticker = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const emoji = STICKER_POOL[stickers.length % STICKER_POOL.length];
    const rot = Math.round((Math.random() - 0.5) * 32);
    setStickers((prev) => [...prev.slice(-14), { id: Date.now() + Math.random(), x, y, emoji, rot }]);
  };

  const handleDropRandomSticker = () => {
    const emoji = STICKER_POOL[Math.floor(Math.random() * STICKER_POOL.length)];
    // Keep random stickers inside the central polaroid region, away from top/bottom floating badges
    const x = 18 + Math.random() * 64;
    const y = 24 + Math.random() * 52;
    const rot = Math.round((Math.random() - 0.5) * 34);
    setStickers((prev) => [...prev.slice(-14), { id: Date.now() + Math.random(), x, y, emoji, rot }]);
  };

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">
            Satu Tahun{' '}
            <span className="highlight-hand">Cerita &amp; Tawa</span> Bareng Jojoy
          </h1>

          <p className="hero-subtitle">{COUPLE_CONFIG.heroSubtitle}</p>

          <div className="paper-card counter-card">
            <div className="counter-label">
              <span>⏱️ Total hari bersama jojoy sayang </span>
              <span>
                {COUPLE_CONFIG.partnerA} &amp; {COUPLE_CONFIG.partnerB}
              </span>
            </div>

            <div className="counter-grid">
              <div className="counter-box">
                <span className="counter-num">{together.days}</span>
                <span className="counter-unit">Hari</span>
              </div>
              <div className="counter-box">
                <span className="counter-num">{String(together.hours).padStart(2, '0')}</span>
                <span className="counter-unit">Jam</span>
              </div>
              <div className="counter-box">
                <span className="counter-num">{String(together.minutes).padStart(2, '0')}</span>
                <span className="counter-unit">Menit</span>
              </div>
              <div className="counter-box">
                <span className="counter-num">{String(together.seconds).padStart(2, '0')}</span>
                <span className="counter-unit">Detik</span>
              </div>
            </div>

            <div className="hero-countdown-pill">
              {isAnnivReached ? (
                <span>🎉 Yeay! Hari ini genap 1 Tahun bersama — Happy 1st Anniversary sayangku!</span>
              ) : (
                <>
                  <span>
                    {untilAnniv.days} hari {untilAnniv.hours} jam lagi!
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="hero-actions">
            <a href="#perjalanan" className="btn-cute btn-cute-rose" style={{ textDecoration: 'none' }}>
              <span>Yuk lihat setahun lalu!</span>
              <span>↓</span>
            </a>
            <button type="button" className="btn-cute btn-cute-paper" onClick={handleDropRandomSticker}>
              <span>✨Tekan ini buat tambah stiker</span>
            </button>
          </div>
        </div>

        {/* Scroll-linked Parallax Polaroid Collage */}
        <div
          className="hero-collage"
          onClick={handleAddSticker}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleDropRandomSticker()}
          title="Klik di mana saja pada papan kolase untuk menempel stiker lucu!"
          style={{ cursor: 'pointer' }}
        >
          <span className="hero-sticker-float hero-sticker-1" aria-hidden="true">
            📎
          </span>
          <span className="hero-sticker-float hero-sticker-2" aria-hidden="true">
            Edisi 365 Hari ♡
          </span>
          <span className="hero-sticker-float hero-sticker-3" aria-hidden="true">
            Coba tekan di sekitar poto buat tempel stiker!
          </span>

          <div className="polaroid-frame hero-polaroid-main">
            <div className="washi-tape washi-pink" />
            <div className="polaroid-media">
              <SceneIllustration scene="firstSpark" />
            </div>
            <div style={{ marginTop: '0.7rem', textAlign: 'center' }}>
              <div className="font-hand" style={{ fontSize: '1.55rem', fontWeight: 700 }}>
                14 Des &apos;25 — Awal Kita
              </div>
            </div>
          </div>

          <div className="polaroid-frame hero-polaroid-back">
            <div className="washi-tape washi-butter" />
            <div className="polaroid-media">
              <SceneIllustration scene="anniversaryCake" />
            </div>
            <div className="font-hand" style={{ fontSize: '1.25rem', marginTop: '0.45rem', textAlign: 'center' }}>
              1 Tahun! 🎂
            </div>
          </div>

          {stickers.map((s) => (
            <span
              key={s.id}
              className="dropped-sticker"
              style={{ left: `${s.x}%`, top: `${s.y}%`, '--r': `${s.rot}deg` }}
              aria-hidden="true"
            >
              {s.emoji}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
