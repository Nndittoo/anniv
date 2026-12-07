import React, { useRef, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/memories';
import { useReveal } from '../hooks/useScrollProgress';
import { SceneIllustration } from './ScrapbookArtwork';

export function PhotoGallerySection() {
  const sectionRef = useRef(null);
  const visible = useReveal(sectionRef, 0.1);

  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hearts, setHearts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anniv_photo_hearts') || '{}');
    } catch {
      return {};
    }
  });

  const filtered =
    activeCategory === 'Semua'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  const openModal = (photo) => {
    setSelectedPhoto(photo);
    setIsFlipped(false);
  };

  const toggleHeart = (id) => {
    setHearts((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + 1 };
      try {
        localStorage.setItem('anniv_photo_hearts', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  return (
    <section id="galeri" ref={sectionRef} className="section-pad">
      <div className={`container reveal-card ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <h2 className="section-title">Beberapa Momen Kita</h2>
          <p className="section-subtitle">
            Beberapa momen selama 1 tahun ini sayang, kalau semuanya diceritakan panjang banget nanti galery nya. Semoga setiap momen yang kita jalani selalu membekas di hati kita ya sayang.
          </p>
        </div>
        <div className="polaroid-grid">
          {filtered.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="polaroid-card-btn"
              onClick={() => openModal(photo)}
              style={{ '--tilt': `${photo.tilt}deg` }}
            >
              <div className="polaroid-frame">
                <div className={`washi-tape washi-${photo.tapeColor || 'pink'}`} />
                <div className="polaroid-media">
                  {photo.photoUrl ? (
                    <img src={photo.photoUrl} alt={photo.title} loading="lazy" />
                  ) : (
                    <SceneIllustration scene={photo.scene} />
                  )}
                </div>

                <div className="polaroid-caption-row">
                  <span className="polaroid-hand-title">
                    {photo.sticker} {photo.title}
                  </span>
                  <span className="polaroid-sub-date">{photo.date}</span>
                </div>
                <p className="polaroid-desc">{photo.caption}</p>
                <span className="polaroid-hint">
                  Klik untuk balik kartu ↻ {hearts[photo.id] ? `• ❤️ ${hearts[photo.id]}` : ''}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3D Flippable Polaroid Modal */}
      {selectedPhoto && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div className="flip-scene" onClick={(e) => e.stopPropagation()}>
            <div className={`flip-card ${isFlipped ? 'is-flipped' : ''}`}>
              {/* Front Face */}
              <div className="flip-face">
                <div>
                  <div className="polaroid-media" style={{ aspectRatio: '4/3' }}>
                    {selectedPhoto.photoUrl ? (
                      <img decoding='async' src={selectedPhoto.photoUrl} alt={selectedPhoto.title} />
                    ) : (
                      <SceneIllustration scene={selectedPhoto.scene} />
                    )}
                  </div>
                  <div className="polaroid-caption-row" style={{ marginTop: '1rem' }}>
                    <span className="polaroid-hand-title" style={{ fontSize: '1.75rem' }}>
                      {selectedPhoto.sticker} {selectedPhoto.title}
                    </span>
                    <span className="polaroid-sub-date">{selectedPhoto.date}</span>
                  </div>
                  <p className="polaroid-desc" style={{ fontSize: '0.96rem' }}>
                    {selectedPhoto.caption}
                  </p>
                </div>

                <div className="modal-controls">
                  <button
                    type="button"
                    className="btn-cute btn-cute-paper"
                    onClick={() => toggleHeart(selectedPhoto.id)}
                  >
                    <span>❤️</span>
                    <span>Suka ({hearts[selectedPhoto.id] || 0})</span>
                  </button>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      className="btn-cute btn-cute-rose"
                      onClick={() => setIsFlipped(true)}
                    >
                      <span>Balik ↻</span>
                    </button>
                    <button
                      type="button"
                      className="btn-cute"
                      onClick={() => setSelectedPhoto(null)}
                      aria-label="Tutup modal foto"
                    >
                      <span>✕</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Back Face (Secret Note) */}
              <div className="flip-face flip-face-back">
                <div>
                  <h3 className="font-hand" style={{ fontSize: '1.9rem', margin: '0.2rem 0 0.8rem' }}>
                    {selectedPhoto.title} ({selectedPhoto.date})
                  </h3>
                  <p
                    className="font-hand"
                    style={{
                      fontSize: '1.55rem',
                      lineHeight: 1.45,
                      color: 'var(--ink)',
                      margin: 0,
                    }}
                  >
                    &ldquo;{selectedPhoto.backNote}&rdquo;
                  </p>
                </div>

                <div className="modal-controls">
                  <button
                    type="button"
                    className="btn-cute btn-cute-paper"
                    onClick={() => setIsFlipped(false)}
                  >
                    <span>↺ Lihat Foto</span>
                  </button>
                  <button
                    type="button"
                    className="btn-cute"
                    onClick={() => setSelectedPhoto(null)}
                  >
                    <span>Tutup ✕</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
