import React, { useRef, useState } from 'react';
import { LOVE_CHECK_DATA } from '../data/memories';
import { useReveal } from '../hooks/useScrollProgress';

const REACTION_MOODS = ['👀', '😏', '😜', '😈', '🤣', '🫣', '💖'];
const NO_TAUNTS = [
  LOVE_CHECK_DATA.noLabel,
  'Eits meleset! 😜',
  'Kecepatan cahaya~ ⚡',
  'Nggak kena wleee 😝',
  'Susah kan?! 😈',
  'Menyerah aja deh 😂',
  'Klik yang pink aja! 👉💖',
];
const GHOST_LABELS = ['💨 WLEE!', '⚡ NOPE!', '😜 MELESET!', '🏃 KABUR!'];

export function LoveCheckSection() {
  const sectionRef = useRef(null);
  const arenaRef = useRef(null);
  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const lastDodgeAtRef = useRef(0);
  const visible = useReveal(sectionRef, 0.14);

  const [dodgeCount, setDodgeCount] = useState(0);
  const [noState, setNoState] = useState(null); // { x, y, rot }
  const [ghosts, setGhosts] = useState([]);
  const [arenaShaking, setArenaShaking] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const moveNoButton = (pointerClientX = null, pointerClientY = null) => {
    const now = Date.now();
    if (now - lastDodgeAtRef.current < 85) return;
    lastDodgeAtRef.current = now;

    const arena = arenaRef.current;
    const btn = noBtnRef.current;
    const yesBtn = yesBtnRef.current;
    if (!arena || !btn) return;

    const arenaRect = arena.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const yesRect = yesBtn ? yesBtn.getBoundingClientRect() : null;

    // Leave a cheeky ghost marker where the button just escaped from
    const prevCenterX = btnRect.left - arenaRect.left + btnRect.width / 2;
    const prevCenterY = btnRect.top - arenaRect.top + btnRect.height / 2;
    const ghostId = now + Math.random();
    const ghostText = GHOST_LABELS[Math.floor(Math.random() * GHOST_LABELS.length)];
    setGhosts((prev) => [...prev.slice(-4), { id: ghostId, x: prevCenterX, y: prevCenterY, text: ghostText }]);
    window.setTimeout(() => {
      setGhosts((prev) => prev.filter((g) => g.id !== ghostId));
    }, 650);

    const pad = 16;
    const btnW = btn.offsetWidth || btnRect.width;
    const btnH = btn.offsetHeight || btnRect.height;
    const maxX = Math.max(pad, arenaRect.width - btnW - pad);
    const maxY = Math.max(pad, arenaRect.height - btnH - pad);

    const pointerLocalX =
      pointerClientX !== null ? pointerClientX - arenaRect.left : prevCenterX;
    const pointerLocalY =
      pointerClientY !== null ? pointerClientY - arenaRect.top : prevCenterY;

    const overlapsYes = (x, y) => {
      if (!yesRect) return false;
      const absLeft = arenaRect.left + x;
      const absTop = arenaRect.top + y;
      const gap = 14;
      return !(
        absLeft + btnRect.width + gap < yesRect.left ||
        absLeft - gap > yesRect.right ||
        absTop + btnRect.height + gap < yesRect.top ||
        absTop - gap > yesRect.bottom
      );
    };

    // Pick the candidate farthest from the cursor and previous spot (never cornerable!)
    let bestX = pad;
    let bestY = pad;
    let bestScore = -1;

    for (let i = 0; i < 36; i += 1) {
      const cx = pad + Math.random() * (maxX - pad);
      const cy = pad + Math.random() * (maxY - pad);
      if (overlapsYes(cx, cy)) continue;

      const centerX = cx + btnRect.width / 2;
      const centerY = cy + btnRect.height / 2;
      const distFromCursor = Math.hypot(centerX - pointerLocalX, centerY - pointerLocalY);
      const distFromPrev = noState ? Math.hypot(cx - noState.x, cy - noState.y) : 120;
      const score = distFromCursor + distFromPrev * 0.45;

      if (score > bestScore) {
        bestScore = score;
        bestX = cx;
        bestY = cy;
      }
    }

    const randomTilt = Math.round((Math.random() - 0.5) * 44);
    setNoState({ x: Math.round(bestX), y: Math.round(bestY), rot: randomTilt });
    setDodgeCount((c) => {
      const next = c + 1;
      if (next >= 3) {
        setArenaShaking(true);
        window.setTimeout(() => setArenaShaking(false), 260);
      }
      return next;
    });
  };

  // Proximity force-field: dodge BEFORE the cursor even reaches the button!
  const handleArenaPointerMove = (e) => {
    const btn = noBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const triggerRadius = Math.max(rect.width, rect.height) * 0.65 + 42;
    if (dist < triggerRadius) {
      moveNoButton(e.clientX, e.clientY);
    }
  };

  const yesScale = 1 + Math.min(dodgeCount * 0.055, 0.32);
  const noScale = Math.max(0.64, 1 - dodgeCount * 0.045);
  const moodEmoji = REACTION_MOODS[dodgeCount % REACTION_MOODS.length];
  const noButtonText = NO_TAUNTS[Math.min(dodgeCount, NO_TAUNTS.length - 1)];
  const teaseText =
    dodgeCount > 0
      ? LOVE_CHECK_DATA.teaseMessages[(dodgeCount - 1) % LOVE_CHECK_DATA.teaseMessages.length]
      : LOVE_CHECK_DATA.subtext;

  return (
    <section id="pertanyaan" ref={sectionRef} className="section-pad">
      <div className={`container reveal-card ${visible ? 'is-visible' : ''}`}>
        <div className="paper-card love-check-card">
          <div className="washi-tape washi-pink" />

          <span className="section-kicker">{LOVE_CHECK_DATA.kicker}</span>

          <h2 className="love-check-question">{LOVE_CHECK_DATA.question}</h2>

          <p className="love-check-tease" aria-live="polite">
            <span style={{ fontSize: '1.3rem' }}>{moodEmoji}</span>{' '}
            <span>{teaseText}</span>
          </p>

          <div
            ref={arenaRef}
            className={`dodge-arena ${arenaShaking ? 'is-shaking' : ''}`}
            onPointerMove={handleArenaPointerMove}
          >
            {ghosts.map((g) => (
              <span
                key={g.id}
                className="dodge-ghost"
                style={{ left: `${g.x}px`, top: `${g.y}px` }}
                aria-hidden="true"
              >
                {g.text}
              </span>
            ))}

            <button
              ref={yesBtnRef}
              type="button"
              className={`btn-cute btn-cute-rose love-yes-btn ${dodgeCount >= 3 ? 'is-tempting' : ''}`}
              onClick={() => setShowPopup(true)}
              style={{ transform: `scale(${yesScale})` }}
            >
              {LOVE_CHECK_DATA.yesLabel}
            </button>

            <button
              ref={noBtnRef}
              type="button"
              className={`btn-cute btn-cute-paper love-no-btn ${noState ? 'is-dodging' : ''}`}
              onMouseEnter={(e) => moveNoButton(e.clientX, e.clientY)}
              onFocus={() => moveNoButton()}
              onTouchStart={(e) => {
                e.preventDefault();
                const t = e.touches?.[0];
                moveNoButton(t?.clientX ?? null, t?.clientY ?? null);
              }}
              onClick={(e) => {
                e.preventDefault();
                moveNoButton(e.clientX || null, e.clientY || null);
              }}
              style={
                noState
                  ? {
                      transform: `translate3d(${noState.x}px, ${noState.y}px, 0) rotate(${noState.rot}deg) scale(${noScale})`,
                    }
                  : undefined
              }
            >
              {noButtonText}
            </button>
          </div>
        </div>
      </div>

      {/* Funny Sweet Text Popup */}
      {showPopup && (
        <div
          className="modal-backdrop"
          onClick={() => setShowPopup(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="love-popup-title"
        >
          <div className="paper-card love-popup-card" onClick={(e) => e.stopPropagation()}>
            <div className="washi-tape washi-butter" />
            <div style={{ fontSize: '2.6rem', marginBottom: '0.35rem' }}>🥰💖✨</div>
            <h3 id="love-popup-title" className="font-display love-popup-title">
              {LOVE_CHECK_DATA.popupTitle}
            </h3>
            <p className="love-popup-text">{LOVE_CHECK_DATA.popupText}</p>
            <button
              type="button"
              className="btn-cute btn-cute-rose"
              onClick={() => setShowPopup(false)}
            >
              <span>Halah, lanjut 💌</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
