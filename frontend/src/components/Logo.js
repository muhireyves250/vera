import React from 'react';

/**
 * Modern, bold VERA logo with streetwear hand-painted look.
 * VERA: Thick streetwear brush style.
 * Tagline: Wear [Cross with THE] Truth.
 */
export default function Logo({ color = 'currentColor', taglineColor, size = 100 }) {
  const ink = taglineColor || color;
  const scale = size / 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 * scale, padding: `${1 * scale}px 0` }}>
      {/* VERA - Streetwear Brush Style */}
      <svg 
        width={size} 
        height={30 * scale} 
        viewBox="0 0 440 85" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* V */}
        <path d="M10 10 L60 75 L75 75 L125 10" stroke={color} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        {/* E */}
        <path d="M150 10 V75 H210 M150 42 H205 M150 10 H210" stroke={color} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
        {/* R */}
        <path d="M230 75 V10 H285 C310 10 320 25 320 42 C320 58 310 65 285 65 H230 M285 65 L320 75" stroke={color} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
        {/* A */}
        <path d="M345 75 L385 10 L425 75 M355 52 H415" stroke={color} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      
      {/* Tagline: WEAR [Cross with THE] TRUTH */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 10 * scale, 
        textTransform: 'uppercase',
        fontSize: 7 * scale,
        fontWeight: 900,
        letterSpacing: `${0.25 * scale}em`,
        color: ink,
        fontFamily: "'DM Sans', sans-serif",
        marginTop: -1 * scale
      }}>
        <span>Wear</span>
        
        {/* Integrated Cross with 'THE' */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 12 * scale, height: 18 * scale }}>
          <svg width={12 * scale} height={18 * scale} viewBox="0 0 26 42" fill="none">
            <path d="M13 2 V40 M2 14 H24" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          </svg>
          <div style={{ 
            position: 'absolute', 
            top: `${4 * scale}px`, 
            left: '50%', 
            transform: 'translateX(-50%)', 
            fontSize: 3.5 * scale, 
            letterSpacing: '0',
            background: 'rgba(9, 9, 11, 1)',
            padding: `0 ${0.5 * scale}px`,
            color: ink,
            fontWeight: 900
          }}>
            THE
          </div>
        </div>
        
        <span>Truth</span>
      </div>
    </div>
  );
}

