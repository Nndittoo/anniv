import React, { useRef, useState } from 'react';
import { LOVE_LETTER } from '../data/memories';
import { useReveal, useScrollProgressVar } from '../hooks/useScrollProgress';

export function LoveLetterSection() {
  const sectionRef = useRef(null);
  useScrollProgressVar(sectionRef, { mode: 'pass' });
  const visible = useReveal(sectionRef, 0.15);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="surat" ref={sectionRef} className="section-pad letter-section">
      <div className={`container reveal-card ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <h2 className="section-title">Sepucuk Surat Untuk Sayang</h2>
          <p className="section-subtitle">
            {isOpen
              ? 'Suratnya sudah terbuka — baca pelan-pelan ya ♡'
              : 'Tekan 14/12 di tengah amplop untuk buka amplopnya.'}
          </p>
        </div>

        <div className="envelope-stage">
          <div className={`envelope-wrapper ${isOpen ? 'is-open' : ''}`}>
            <div className="envelope-body">
              <div className="envelope-flap" />

              <button
                type="button"
                className="wax-seal-btn"
                onClick={() => setIsOpen(true)}
                aria-label="Buka segel surat cinta"
              >
                {LOVE_LETTER.sealText}
              </button>

              <article className="envelope-letter-sheet" aria-live="polite">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.9rem',
                    borderBottom: '1px dashed rgba(111,93,85,0.25)',
                    paddingBottom: '0.6rem',
                  }}
                >
                  <span className="font-hand" style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--rose-deep)' }}>
                    {LOVE_LETTER.salutation}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-muted)' }}>
                    14 Des 2026
                  </span>
                </div>

                {LOVE_LETTER.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      margin: '0 0 0.9rem',
                      lineHeight: 1.75,
                      fontSize: '0.98rem',
                      color: 'var(--ink)',
                    }}
                  >
                    {p}
                  </p>
                ))}

                <div style={{ marginTop: '1.2rem' }}>
                  <div style={{ fontSize: '0.92rem', color: 'var(--ink-soft)' }}>{LOVE_LETTER.closing}</div>
                  <div className="font-hand" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--rose-deep)' }}>
                    {LOVE_LETTER.signature}
                  </div>
                </div>
              </article>

              <div className="envelope-pocket" />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {!isOpen ? (
              <button type="button" className="btn-cute btn-cute-rose" onClick={() => setIsOpen(true)}>
                <span>💌 Buka Amplop Surat</span>
              </button>
            ) : (
              <button type="button" className="btn-cute btn-cute-paper" onClick={() => setIsOpen(false)}>
                <span>✉️ Lipat Kembali Amplop</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
