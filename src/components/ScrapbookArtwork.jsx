import React from 'react';

/**
 * Ilustrasi scrapbook SVG bawaan agar website langsung cantik & ringan
 * sebelum foto asli dimasukkan ke `public/photos/`.
 */
export function SceneIllustration({ scene = 'firstSpark', className = '' }) {
  switch (scene) {
    case 'coffeeRain':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="240" fill="#e5edf2" />
          <path d="M0 165 Q80 150 160 165 T320 160 L320 240 L0 240 Z" fill="#d9c6b0" />
          {/* Rain drops */}
          <g stroke="#8fb3cc" strokeWidth="2.5" strokeLinecap="round" opacity="0.75">
            <line x1="45" y1="26" x2="36" y2="48" />
            <line x1="92" y1="18" x2="83" y2="42" />
            <line x1="230" y1="22" x2="221" y2="45" />
            <line x1="278" y1="36" x2="269" y2="58" />
            <line x1="160" y1="15" x2="152" y2="35" />
          </g>
          {/* Umbrella */}
          <path d="M88 115 C95 55, 225 55, 232 115 Z" fill="#dc6d7a" />
          <path d="M124 115 C132 62, 188 62, 196 115 Z" fill="#f29aa5" />
          <line x1="160" y1="62" x2="160" y2="178" stroke="#5a453b" strokeWidth="4" strokeLinecap="round" />
          <path d="M160 178 C160 190, 174 190, 174 178" fill="none" stroke="#5a453b" strokeWidth="4" strokeLinecap="round" />
          {/* Two coffee cups */}
          <rect x="98" y="162" width="38" height="40" rx="6" fill="#fffdf8" stroke="#5a453b" strokeWidth="2.5" />
          <path d="M136 170 C148 170, 148 190, 136 190" fill="none" stroke="#5a453b" strokeWidth="2.5" />
          <rect x="184" y="162" width="38" height="40" rx="6" fill="#fae5b4" stroke="#5a453b" strokeWidth="2.5" />
          <path d="M222 170 C234 170, 234 190, 222 190" fill="none" stroke="#5a453b" strokeWidth="2.5" />
          {/* Steam hearts */}
          <path d="M117 150 c-4-6-11-2-11 3 0 5 11 10 11 10s11-5 11-10c0-5-7-9-11-3z" fill="#dc6d7a" opacity="0.8" />
          <path d="M203 148 c-4-6-11-2-11 3 0 5 11 10 11 10s11-5 11-10c0-5-7-9-11-3z" fill="#dc6d7a" opacity="0.8" />
        </svg>
      );

    case 'photobooth':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="240" fill="#fce9ec" />
          <rect x="40" y="24" width="110" height="192" rx="8" fill="#fff" stroke="#382c27" strokeWidth="2.5" transform="rotate(-5 95 120)" />
          <rect x="52" y="38" width="86" height="68" rx="4" fill="#fde2b8" transform="rotate(-5 95 120)" />
          <rect x="52" y="116" width="86" height="68" rx="4" fill="#d9eadc" transform="rotate(-5 95 120)" />
          {/* Cute faces in strip */}
          <circle cx="84" cy="70" r="14" fill="#f7c8b8" />
          <circle cx="110" cy="74" r="14" fill="#f7c8b8" />
          <circle cx="84" cy="148" r="14" fill="#f7c8b8" />
          <circle cx="110" cy="148" r="14" fill="#f7c8b8" />
          {/* Camera doodle on right */}
          <rect x="176" y="74" width="108" height="80" rx="14" fill="#739a79" stroke="#382c27" strokeWidth="3" />
          <rect x="200" y="60" width="38" height="16" rx="6" fill="#f2c864" stroke="#382c27" strokeWidth="2.5" />
          <circle cx="230" cy="114" r="24" fill="#fffdf8" stroke="#382c27" strokeWidth="3" />
          <circle cx="230" cy="114" r="14" fill="#382c27" />
          <circle cx="235" cy="108" r="4" fill="#fff" />
          <text x="188" y="185" fontSize="18" fill="#bf4c5b" fontFamily="Caveat, cursive" fontWeight="700">
            3.. 2.. 1.. Cheese!
          </text>
        </svg>
      );

    case 'sunsetWalk':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6b29a" />
              <stop offset="65%" stopColor="#fde1a9" />
              <stop offset="100%" stopColor="#f8edd8" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="url(#sunsetSky)" />
          <circle cx="160" cy="122" r="46" fill="#ff9e6d" opacity="0.88" />
          <path d="M0 165 Q90 140 180 162 T320 155 L320 240 L0 240 Z" fill="#6f8d72" />
          {/* Two silhouettes holding hands */}
          <circle cx="138" cy="138" r="13" fill="#382c27" />
          <rect x="128" y="152" width="20" height="38" rx="8" fill="#382c27" />
          <circle cx="176" cy="141" r="12" fill="#382c27" />
          <rect x="166" y="154" width="20" height="36" rx="8" fill="#dc6d7a" />
          <path d="M148 168 L166 168" stroke="#382c27" strokeWidth="4" strokeLinecap="round" />
          <path d="M157 110 c-4-5-10-1-10 3 0 4 10 9 10 9s10-5 10-9c0-4-6-8-10-3z" fill="#dc6d7a" />
        </svg>
      );

    case 'nightCall':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="240" fill="#2c2944" />
          <circle cx="248" cy="56" r="24" fill="#fbe39b" />
          <circle cx="258" cy="50" r="20" fill="#2c2944" />
          <g fill="#fff6cf">
            <circle cx="52" cy="48" r="2.5" />
            <circle cx="110" cy="34" r="2" />
            <circle cx="176" cy="62" r="3" />
            <circle cx="80" cy="96" r="2" />
            <circle cx="278" cy="116" r="2.5" />
          </g>
          {/* Phone screen */}
          <rect x="112" y="64" width="96" height="148" rx="16" fill="#fffdf8" stroke="#1b182b" strokeWidth="4" />
          <rect x="124" y="84" width="72" height="96" rx="8" fill="#efe7fb" />
          <circle cx="160" cy="122" r="20" fill="#dc6d7a" opacity="0.22" />
          <path d="M160 116 c-5-7-14-2-14 4 0 7 14 14 14 14s14-7 14-14c0-6-9-11-14-4z" fill="#dc6d7a" />
          <text x="131" y="166" fontSize="13" fill="#4c3e6b" fontWeight="700">
            01:24 AM ♡
          </text>
        </svg>
      );

    case 'picnicDay':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="240" fill="#d8ecd7" />
          {/* Checkered blanket */}
          <polygon points="48,188 160,115 272,188 160,230" fill="#fffdf8" stroke="#dc6d7a" strokeWidth="3" />
          <polygon points="104,151 160,115 216,151 160,188" fill="#f7c8cf" opacity="0.7" />
          {/* Basket & strawberries */}
          <rect x="126" y="128" width="68" height="38" rx="8" fill="#c7955c" stroke="#5c3f22" strokeWidth="2.5" />
          <path d="M138 128 C142 102, 178 102, 182 128" fill="none" stroke="#5c3f22" strokeWidth="3" />
          <circle cx="98" cy="176" r="10" fill="#dc6d7a" />
          <circle cx="215" cy="174" r="11" fill="#f2c864" />
          <circle cx="62" cy="48" r="22" fill="#f8d878" />
        </svg>
      );

    case 'snackTime':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="240" fill="#fdf1cf" />
          {/* Two bowls */}
          <path d="M52 135 Q52 190 105 190 Q158 190 158 135 Z" fill="#dc6d7a" stroke="#382c27" strokeWidth="2.5" />
          <ellipse cx="105" cy="135" rx="53" ry="12" fill="#fff3d6" stroke="#382c27" strokeWidth="2.5" />
          <path d="M168 135 Q168 190 221 190 Q274 190 274 135 Z" fill="#739a79" stroke="#382c27" strokeWidth="2.5" />
          <ellipse cx="221" cy="135" rx="53" ry="12" fill="#fff3d6" stroke="#382c27" strokeWidth="2.5" />
          <text x="68" y="88" fontSize="22" fontFamily="Caveat, cursive" fontWeight="700" fill="#382c27">
            Tim Aduk vs Tidak Aduk!
          </text>
        </svg>
      );

    case 'anniversaryCake':
      return (
        <svg viewBox="0 0 320 240" className={className} style={{ width: '100%', height: '100%' }}>
          <rect width="320" height="240" fill="#faece8" />
          {/* Confetti */}
          <circle cx="52" cy="45" r="5" fill="#f2c864" />
          <circle cx="268" cy="52" r="5" fill="#739a79" />
          <circle cx="84" cy="84" r="4" fill="#9e88c4" />
          <circle cx="238" cy="92" r="4" fill="#dc6d7a" />
          {/* Cake */}
          <rect x="86" y="138" width="148" height="60" rx="12" fill="#f7c8cf" stroke="#382c27" strokeWidth="2.5" />
          <rect x="108" y="98" width="104" height="44" rx="10" fill="#fffdf8" stroke="#382c27" strokeWidth="2.5" />
          <path d="M108 112 Q125 125 142 112 T176 112 T212 112" fill="none" stroke="#dc6d7a" strokeWidth="4" />
          {/* Candle "1" */}
          <rect x="155" y="64" width="10" height="34" rx="3" fill="#f2c864" stroke="#382c27" strokeWidth="2" />
          <path d="M160 44 C166 52, 166 60, 160 62 C154 60, 154 52, 160 44 Z" fill="#ff8f40" />
          <text x="114" y="175" fontSize="22" fontFamily="Caveat, cursive" fontWeight="700" fill="#5e2932">
            14 Des • 1 Tahun!
          </text>
        </svg>
      );

    case 'firstSpark':
default:
  return (
    <div className={`relative w-full h-full overflow-hidden ${className || ''}`}>
      <img
        src="/photos/he.jpeg"
        className="w-full h-full object-cover block"
      />

      {/* Gunakan "top-1/2 -translate-y-1/2" jika ingin pas di tengah-tengah foto */}
      <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 bg-[#fffdf8] border-[2.2px] border-[#382c27] rounded-[18px] px-4 py-1 whitespace-nowrap shadow-sm">
        <span
          style={{ fontFamily: 'Caveat, cursive' }}
          className="text-[20px] font-bold text-[#bf4c5b]"
        >
          14 Desember 2025 ♡
        </span>
      </div>
    </div>
  );
  }
}

/**
 * Bunga SVG terperinci untuk fitur "Memberikan Bunga"
 */
export function FlowerStemSVG({ color = '#e57c8a', accent = '#f9c2c9', height = 140 }) {
  return (
    <svg width="64" height={height} viewBox="0 0 64 140" style={{ overflow: 'visible' }}>
      {/* Stem & leaves */}
      <path d="M32 42 Q28 92 32 138" fill="none" stroke="#628a68" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M31 94 Q12 84 14 70 Q28 74 31 90 Z" fill="#739a79" stroke="#382c27" strokeWidth="1.5" />
      <path d="M32 106 Q52 94 49 80 Q36 85 32 102 Z" fill="#84aa89" stroke="#382c27" strokeWidth="1.5" />

      {/* Petals */}
      <g transform="translate(32 34)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-14"
            rx="10"
            ry="15"
            fill={color}
            stroke="#382c27"
            strokeWidth="1.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="9.5" fill={accent} stroke="#382c27" strokeWidth="1.6" />
        <circle cx="-2.5" cy="-2" r="2" fill="#fff" opacity="0.7" />
      </g>
    </svg>
  );
}

/**
 * Toples kaca imut untuk widget "Love Jar"
 */
export function LoveJarSVG() {
  return (
    <svg width="146" height="168" viewBox="0 0 146 168">
      <rect x="40" y="10" width="66" height="16" rx="6" fill="#d9be9c" stroke="#382c27" strokeWidth="2.5" />
      <rect x="46" y="26" width="54" height="10" rx="3" fill="#c4a37c" stroke="#382c27" strokeWidth="2" />
      <path
        d="M36 36 H110 L122 58 V142 C122 153 114 160 102 160 H44 C32 160 24 153 24 142 V58 Z"
        fill="rgba(255, 253, 248, 0.85)"
        stroke="#382c27"
        strokeWidth="2.8"
      />
      {/* Paper stars/hearts inside jar */}
      <circle cx="52" cy="134" r="11" fill="#f7c8cf" stroke="#382c27" strokeWidth="1.6" />
      <circle cx="75" cy="138" r="12" fill="#f4cc6c" stroke="#382c27" strokeWidth="1.6" />
      <circle cx="96" cy="132" r="10" fill="#a7cca9" stroke="#382c27" strokeWidth="1.6" />
      <circle cx="62" cy="116" r="11" fill="#d5c7ed" stroke="#382c27" strokeWidth="1.6" />
      <circle cx="86" cy="114" r="11" fill="#f9dfe2" stroke="#382c27" strokeWidth="1.6" />
      <path d="M73 84 c-5-7-13-2-13 4 0 6 13 13 13 13s13-7 13-13c0-6-8-11-13-4z" fill="#dc6d7a" />
      {/* Jar highlight */}
      <path d="M36 66 V135" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}
