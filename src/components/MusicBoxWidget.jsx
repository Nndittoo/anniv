import React, { useEffect, useRef, useState } from 'react';
import { COUPLE_CONFIG } from '../data/memories';

// Gentle C-major / F-major music-box arpeggio frequencies (Hz)
const MELODY_NOTES = [523.25, 659.25, 783.99, 987.77, 880.0, 659.25, 587.33, 783.99];

export function MusicBoxWidget() {
  const [playing, setPlaying] = useState(false);
  const mode = COUPLE_CONFIG.hasCustomMusic ? 'mp3' : 'synth';
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    };
  }, []);

  const playNote = (freq) => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.2);
  };

  const togglePlay = () => {
    if (mode === 'mp3' && audioRef.current) {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
      }
      return;
    }

    if (playing) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
      setPlaying(false);
    } else {
      playNote(MELODY_NOTES[stepRef.current % MELODY_NOTES.length]);
      stepRef.current += 1;
      timerRef.current = window.setInterval(() => {
        playNote(MELODY_NOTES[stepRef.current % MELODY_NOTES.length]);
        stepRef.current += 1;
      }, 650);
      setPlaying(true);
    }
  };

  return (
    <>
      {mode === 'mp3' && <audio ref={audioRef} src={COUPLE_CONFIG.musicUrl} loop />}
      <button
        type="button"
        className="music-fab"
        onClick={togglePlay}
        aria-label={playing ? 'Jeda musik latar' : 'Putar musik latar lembut'}
      >
        <span className={`vinyl-disc ${playing ? 'is-spinning' : ''}`}>
          <span style={{ fontSize: '0.7rem', color: '#fff' }}>♪</span>
        </span>
        <span style={{ textAlign: 'left', lineHeight: 1.15 }}>
          <span style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800 }}>
            {playing ? 'Sedang Diputar' : 'Putar Musik'}
          </span>
          <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--ink-soft)' }}>
            {COUPLE_CONFIG.musicTitle}
          </span>
        </span>
      </button>
    </>
  );
}
