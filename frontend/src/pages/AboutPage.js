import React from 'react';
import { tokens, font } from '../tokens';
import { useLocalStorageState } from '../hooks/useLocalStorageState';

const Pillar = ({ id, title, text, isMobile }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 16, 
    flex: 1, 
    paddingTop: 24, 
    borderTop: `1px solid ${tokens.border}` 
  }}>
    <p style={{ fontSize: 13, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>{id}</p>
    <h3 style={{ fontSize: 22, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, margin: 0, lineHeight: 1.2 }}>{title}</h3>
    <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.7, margin: 0 }}>{text}</p>
  </div>
);

export default function AboutPage({ isMobile }) {
  const [manifesto] = useLocalStorageState('vera_admin_cms_manifesto', {
    heroTitle: 'Defying the Ordinary.',
    visionBody: "VERA was born to bridge the gap between architectural streetwear and unapologetic faith. We don't just print designs; we engineer luxury silhouettes that stand with heritage fashion houses.",
    pillars: [
      { id: '01', title: 'Foundation', text: 'Bridging the standard between luxury silhouettes and a bold message of faith.' },
      { id: '02', title: 'Quality', text: 'Bespoke heavyweight fabrics, custom dye washes, and structural engineering.' },
      { id: '03', title: 'The Mission', text: 'A movement to inspire unshakable confidence and equip believers.' }
    ]
  });

  return (
    <div style={{ background: tokens.bg, minHeight: '100vh', fontFamily: font, color: tokens.ink }}>
      
      {/* Condensed Hero Section */}
      <div style={{ 
        paddingTop: isMobile ? 120 : 140, 
        paddingBottom: isMobile ? 60 : 80, 
        paddingLeft: 24, 
        paddingRight: 24,
        borderBottom: `1px solid ${tokens.borderStrong || 'rgba(148, 163, 184, 0.18)'}`,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Background Mark */}
        <div style={{
          position: 'absolute',
          top: -50,
          right: -50,
          fontSize: isMobile ? 250 : 350,
          fontWeight: 900,
          color: tokens.surface,
          zIndex: 0,
          opacity: 0.4,
          pointerEvents: 'none',
          letterSpacing: '-0.05em'
        }}>
          V
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <p style={{ 
            fontSize: 12, 
            fontWeight: 800, 
            textTransform: 'uppercase', 
            letterSpacing: '0.2em', 
            color: tokens.accent, 
            marginBottom: 20 
          }}>
            Est. 2026 — The Manifesto
          </p>
          <h1 style={{ 
            fontSize: isMobile ? 48 : 80, 
            fontWeight: 900, 
            textTransform: 'uppercase', 
            letterSpacing: '-0.04em',
            margin: 0,
            lineHeight: 0.9,
            maxWidth: 800
          }}>
            {(manifesto?.heroTitle || 'Defying the Ordinary.').split(' ').slice(0, -1).join(' ')} <br /> <span style={{ color: tokens.muted2 }}>{(manifesto?.heroTitle || 'Defying the Ordinary.').split(' ').slice(-1)}</span>
          </h1>
        </div>
      </div>

      {/* Tighter Grid Area */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: isMobile ? '60px 24px' : '80px 24px' }}>
        
        {/* Row 1: Intro Text (Reduced Vertical Height) */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1.5fr', 
          gap: isMobile ? 40 : 80,
          marginBottom: 80
        }}>
          <div>
            <h2 style={{ fontSize: isMobile ? 32 : 42, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em', margin: '0 0 24px' }}>
              The VERA Vision
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 18, color: tokens.muted2, lineHeight: 1.8, marginBottom: 0, fontWeight: 500 }}>
              {manifesto?.visionBody || 'VERA Manifesto'}
            </p>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', 
          gap: isMobile ? 48 : 64,
          marginBottom: 80 
        }}>
          {(manifesto?.pillars || []).map(pillar => (
            <Pillar 
               key={pillar.id}
               id={pillar.id}
               isMobile={isMobile}
               title={pillar.title}
               text={pillar.text}
            />
          ))}
        </div>

        {/* Thinner, More Cinematic Mid-Banner */}
        <div style={{ 
          width: '100%', 
          height: isMobile ? 220 : 360, 
          backgroundImage: `url('C:\\Users\\Yves\\.gemini\\antigravity\\brain\\e6f88e34-dfde-45e2-a5a6-c8c72ba8f6b9\\artifacts\\vera_editorial_bh_01.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 8, 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `1px solid ${tokens.border}`,
          position: 'relative',
          overflow: 'hidden'
        }}>
           <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8))' }} />
           <p style={{ color: tokens.ink, fontSize: isMobile ? 12 : 14, fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 40px', maxWidth: 600, lineHeight: 1.6 }}>
             "Designed for the bold, built for everyday believers."
           </p>
        </div>

      </div>
    </div>
  );
}
