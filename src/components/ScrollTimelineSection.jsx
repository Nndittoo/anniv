import React, { useRef, useState } from 'react';
import { TIMELINE_CHAPTERS } from '../data/memories';
import { useScrollProgressVar } from '../hooks/useScrollProgress';
import { SceneIllustration } from './ScrapbookArtwork';

const TILT_PATTERN = [-2.2, 1.8, -1.5, 2.3, -1.9, 1.6];

export function ScrollTimelineSection() {
  const stageRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);

  useScrollProgressVar(stageRef, {
    mode: 'sticky',
    onProgress: (p) => {
      const rounded = Math.round(p * 100);
      setScrollPct((prev) => (prev !== rounded ? rounded : prev));
    },
  });

  // Active chapter index based on scroll progress
  const activeIdx = Math.min(
    TIMELINE_CHAPTERS.length - 1,
    Math.floor((scrollPct / 100) * TIMELINE_CHAPTERS.length)
  );
  const dashLength = 1200;
  const dashOffset = Math.round(dashLength * (1 - scrollPct / 100));

  return (
    <section id="perjalanan" ref={stageRef} className="timeline-scroll-stage">
      <div className="timeline-sticky-frame">
        <div className="container timeline-top-meta">
          <div>
            <h2 className="section-title"></h2>
            <p className="section-subtitle">
              Masih nggak nyangka, setahun samandu itu kaya 1 hari 🤩
            </p>
          </div>

          <div className="timeline-scroll-meter">
            <span>{TIMELINE_CHAPTERS[activeIdx]?.sticker}</span>
            <span>{TIMELINE_CHAPTERS[activeIdx]?.month}</span>
            <span style={{ color: 'var(--rose-deep)' }}>({scrollPct}%)</span>
          </div>
        </div>

        <div className="timeline-rail-wrap">
          {/* Scroll-linked SVG ribbon thread */}
          <svg
            className="timeline-svg-thread"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 30 Q150 6 300 30 T600 30 T900 30 T1200 30"
              fill="none"
              stroke="rgba(111, 93, 85, 0.16)"
              strokeWidth="3"
              strokeDasharray="8 8"
            />
            <path
              d="M0 30 Q150 6 300 30 T600 30 T900 30 T1200 30"
              fill="none"
              stroke="#dc6d7a"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={dashLength}
              strokeDashoffset={dashOffset}
            />
          </svg>

          <div className="timeline-track-cards">
            {TIMELINE_CHAPTERS.map((item, idx) => (
              <article
                key={item.id}
                className="timeline-card"
                style={{ '--card-tilt': `${TILT_PATTERN[idx % TILT_PATTERN.length]}deg` }}
              >
                <div className={`washi-tape washi-${item.tapeColor || 'pink'}`} />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.6rem',
                  }}
                >
                  <span className="timeline-card-badge">
                    {item.sticker} {item.badge}
                  </span>
                  <span className="timeline-card-month">{item.month}</span>
                </div>

                <div className="polaroid-media" style={{ marginBottom: '0.75rem' }}>
                  {item.photoUrl ? (
                    <img src={item.photoUrl} alt={item.title} loading="lazy" />
                  ) : (
                    <SceneIllustration scene={item.scene} />
                  )}
                </div>

                <h3 className="timeline-card-title">{item.title}</h3>
                <p className="timeline-card-note">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
