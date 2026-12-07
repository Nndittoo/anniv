import React, { useState } from 'react';
import { COUPLE_CONFIG } from '../data/memories';

export function FooterSection() {
  const [hugs, setHugs] = useState(() => {
    try {
      return Number(localStorage.getItem('anniv_hug_count') || 1);
    } catch {
      return 1;
    }
  });
  const [hugAnim, setHugAnim] = useState(false);

  const cleanPhone = (COUPLE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  const hugMessage =
    COUPLE_CONFIG.whatsappHugMessage ||
    'Aku da buka websitenya sayang, ini papku setelah aku bacanya!"';
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(hugMessage)}`;

  const sendHug = () => {
    setHugs((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem('anniv_hug_count', String(next));
      } catch {
        // ignore
      }
      return next;
    });
    setHugAnim(true);
    window.setTimeout(() => setHugAnim(false), 500);
  };

  return (
    <footer className="section-pad" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
      <div className="container">
        <div
          className="paper-card"
          style={{
            padding: 'clamp(1.8rem, 4vw, 2.8rem)',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #fffdf8 0%, #faece8 100%)',
          }}
        >
          <div className="washi-tape washi-butter" />
          <div style={{ fontSize: '2.2rem', marginBottom: '0.4rem' }}>🥂</div>
          <h2 className="font-display" style={{ margin: '0 0 0.6rem', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
            Happy 1st Anniversary, {COUPLE_CONFIG.partnerB} Sayang !
          </h2>
          <p
            style={{
              margin: '0 auto 1.4rem',
              maxWidth: '52ch',
              color: 'var(--ink-soft)',
              lineHeight: 1.65,
            }}
          >
            Terima kasih sudah membuka setiap bagian scrapbook kecil ini. Semoga tanggal 14
            Desember kita selalu dipenuhi hal baik!
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cute btn-cute-rose"
            onClick={sendHug}
            style={{
              textDecoration: 'none',
              transform: hugAnim ? 'scale(1.08)' : undefined,
            }}
          >
            <span>🤗 Kirim Peluk Virtual via WhatsApp</span>
            <span>({hugs})</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
