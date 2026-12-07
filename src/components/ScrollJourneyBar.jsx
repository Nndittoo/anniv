import React from 'react';
import { COUPLE_CONFIG } from '../data/memories';

export function ScrollJourneyBar({ scrollProgress }) {
  const percent = Math.round(scrollProgress * 100);

  return (
    <header className="journey-bar">
      <div className="container journey-bar-inner">
        <a href="#hero" className="journey-brand">
          <span>📒</span>
          <span>{COUPLE_CONFIG.coupleTitle}</span>
        </a>

        <div className="journey-track-wrap" aria-label={`Progress membaca cerita ${percent}%`}>
          <span>14 Des &apos;25</span>
          <div className="journey-track">
            <div className="journey-fill" />
            <span className="journey-plane" aria-hidden="true">
              💌
            </span>
          </div>
          <span>14 Des &apos;26</span>
        </div>
      </div>
    </header>
  );
}
