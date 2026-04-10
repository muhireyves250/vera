import React, { useState, useEffect } from 'react';
import { tokens, font } from '../tokens';
import ProductCard from '../components/ProductCard';
import { useLocalStorageState } from '../hooks/useLocalStorageState';

const CATEGORY_FILTERS = ['All', '👕 T-Shirts', '🧥 Jumpers', '🧢 Caps'];
const QUICK_FILTERS = ['New arrivals', 'Best sellers', 'On sale'];

const INITIAL_SECTIONS = [
  { id: 1, name: 'Hero Video Banner', type: 'Media Fullwidth', status: 'Active' },
  { id: 2, name: 'New Arrivals Carousel', type: 'Product Grid', status: 'Active' },
  { id: 3, name: 'Verse of the Day Feature', type: 'Text Block', status: 'Active' },
  { id: 4, name: 'Season Campaign Banner', type: 'Promo Banner', status: 'Active' },
  { id: 5, name: 'Streetwear x Faith Editorial', type: 'Blog Feature', status: 'Active' },
];

const HERO_SLIDES = [
  {
    line1: 'Wear your faith.',
    line2: 'Unapologetically.',
    p: 'Premium streetwear silhouettes merged with timeless scripture. Designed for the bold, built for everyday believers.'
  },
  {
    line1: 'Scripture in motion.',
    line2: 'Uncompromised.',
    p: 'Heavyweight garments crafted with divine intent. Stand firm in your beliefs without sacrificing your aesthetic.'
  },
  {
    line1: 'Truth carved in cotton.',
    line2: 'Undeniably.',
    p: 'High-end luxury blanks carrying eternal words. Step into the world wearing truth that speaks before you do.'
  }
];

function SectionTitle({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
      <span
        style={{
          width: 6,
          height: 22,
          borderRadius: 3,
          background: tokens.logoGradient,
          flexShrink: 0,
          opacity: 0.9,
        }}
      />
      <h2 style={{ fontFamily: font, fontSize: 17, fontWeight: 600, color: tokens.ink, margin: 0, letterSpacing: '-0.02em' }}>
        {children}
      </h2>
    </div>
  );
}

function PillRow({ items, activeFilter, onFilterChange }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        overflowX: 'auto',
        paddingBottom: 4,
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {items.map(f => {
        const active = activeFilter === f;
        return (
          <button
            key={f}
            type="button"
            onClick={() => onFilterChange(f)}
            style={{
              padding: '9px 17px',
              borderRadius: 999,
              border: `1px solid ${active ? 'rgba(196, 168, 90, 0.35)' : tokens.border}`,
              fontSize: 13,
              fontWeight: active ? 600 : 500,
              cursor: 'pointer',
              background: active ? tokens.accentSubtle : tokens.surface,
              color: active ? tokens.accent : tokens.muted,
              fontFamily: font,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {f}
          </button>
        );
      })}
    </div>
  );
}

export default function HomePage({ products, onAddToCart, onViewProduct, onNavigate, activeFilter, onFilterChange, wishlist, onToggleWishlist, isMobile }) {
  const [sections] = useLocalStorageState('vera_admin_cms_sections', INITIAL_SECTIONS);
  const [banners] = useLocalStorageState('vera_admin_cms_banners', []);
  const [slideIdx, setSlideIdx] = useState(0);
  const [challengeState, setChallengeState] = useState('study'); // 'study', 'recall', 'success'
  const [userText, setUserText] = useState('');
  
  const targetAnswer = "truth";
  const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, "").trim();

  useEffect(() => {
    if (challengeState === 'recall' && normalize(userText) === normalize(targetAnswer)) {
      setChallengeState('success');
    }
  }, [userText, challengeState]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);



  const renderHero = () => (
    <div
      style={{
        borderRadius: isMobile ? 24 : 32,
        padding: isMobile ? '40px 24px' : '56px 48px',
        marginBottom: 40,
        background: `linear-gradient(135deg, rgba(20,20,22,1) 0%, rgba(9,9,11,1) 100%)`,
        border: `1px solid rgba(255,255,255,0.08)`,
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 32,
        position: 'relative',
        overflow: 'hidden',
        minHeight: isMobile ? 400 : 'auto',
      }}
    >
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url('https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: isMobile ? 'center 20%' : 'center 30%',
          opacity: 0.18,
          mixBlendMode: 'luminosity',
          filter: 'grayscale(100%)',
          pointerEvents: 'none',
        }} 
      />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, #09090b 10%, transparent 100%)`, opacity: 0.85, pointerEvents: 'none' }} />
      {!isMobile && (
        <div 
          style={{
            position: 'absolute', top: 0, right: '-15%', width: '50%', height: '110%',
            background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            transform: 'skewX(-32deg)', transformOrigin: 'top', borderLeft: `1px solid rgba(255, 255, 255, 0.08)`,
            boxShadow: '-24px 0 60px rgba(0,0,0,0.6)', pointerEvents: 'none', zIndex: 0,
          }} 
        />
      )}
      <div style={{ maxWidth: 580, position: 'relative', zIndex: 1, textAlign: isMobile ? 'center' : 'left', alignSelf: isMobile ? 'center' : 'flex-start' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', marginBottom: 24 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: tokens.accent, boxShadow: `0 0 10px ${tokens.accent}` }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: tokens.muted2, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Welcome to VERA
          </span>
        </div>
        <div style={{ display: 'grid', width: '100%', marginBottom: 32 }}>
           {HERO_SLIDES.map((slide, i) => (
              <div 
                key={i} 
                style={{ 
                  gridArea: '1 / 1 / 2 / 2',
                  opacity: slideIdx === i ? 1 : 0,
                  transform: slideIdx === i ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.98)',
                  transition: 'all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  pointerEvents: slideIdx === i ? 'auto' : 'none',
                  zIndex: slideIdx === i ? 2 : 1,
                  visibility: slideIdx === i ? 'visible' : 'hidden',
                }}
              >
                <h1 style={{ 
                  fontFamily: "'Helvetica Neue', Helvetica, 'Arial Black', sans-serif", 
                  fontSize: isMobile ? '38px' : 'clamp(36px, 5vw, 54px)', 
                  fontWeight: 900, color: tokens.ink, lineHeight: 1.05, margin: '0 0 24px', letterSpacing: '-0.04em' 
                }}>
                  {slide.line1}<br/>
                  <span style={{ color: tokens.accent }}>{slide.line2}</span>
                </h1>
                <p style={{ 
                  fontFamily: font, fontSize: isMobile ? 15 : 17, fontWeight: 500, 
                  color: 'rgba(228, 228, 231, 0.9)', lineHeight: 1.6, margin: '0 auto', maxWidth: 440 
                }}>
                  {slide.p}
                </p>
              </div>
           ))}
        </div>
        <div style={{ display: 'flex', gap: 16, justifyContent: isMobile ? 'center' : 'flex-start' }}>
          <button
            onClick={() => onNavigate('shop')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 12, padding: isMobile ? '16px 28px' : '18px 40px',
              borderRadius: 999, border: 'none', background: tokens.ink, color: tokens.bg, fontSize: 13, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer', fontFamily: font,
              boxShadow: '0 8px 32px rgba(255,255,255,0.12)', transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
          >
            Explore Collection
            {!isMobile && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>}
          </button>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: isMobile ? 'row' : 'column',
          justifyContent: 'center',
          alignItems: isMobile ? 'flex-start' : 'center',
          textAlign: isMobile ? 'left' : 'center',
          width: isMobile ? '100%' : 280,
          aspectRatio: isMobile ? 'auto' : '1.05 / 1',
          padding: isMobile ? '24px 20px' : 36,
          borderRadius: isMobile ? 20 : 28,
          background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.01) 100%)',
          backdropFilter: 'blur(16px)',
          border: `1px solid rgba(255, 255, 255, 0.1)`,
          borderBottomColor: 'rgba(255,255,255,0.04)',
          borderRightColor: 'rgba(255,255,255,0.04)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.08), 0 24px 48px rgba(0,0,0,0.4)',
          marginTop: isMobile ? 36 : 0,
          marginRight: isMobile ? 0 : 48,
          flexShrink: 0,
          transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease',
          gap: isMobile ? 16 : 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: isMobile ? 44 : 48, height: isMobile ? 44 : 48, borderRadius: '50%', background: 'rgba(196,168,90,0.08)', marginBottom: isMobile ? 0 : 20, flexShrink: 0 }}>
          <svg width={isMobile ? "20" : "22"} height={isMobile ? "20" : "22"} viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 2 : 6, marginBottom: isMobile ? 12 : 24, width: '100%' }}>
            <span style={{ fontSize: isMobile ? 12 : 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', lineHeight: 1.2 }}>
              Complimentary
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Shipping Over $50
            </span>
          </div>
          <div style={{ 
            fontSize: isMobile ? 11 : 12, color: tokens.muted2, lineHeight: 1.6, 
            borderTop: `1px solid rgba(255,255,255,0.08)`, paddingTop: isMobile ? 12 : 20, width: '100%',
            position: 'relative',
            fontWeight: 500
          }}>
            <div style={{ position: 'absolute', top: -1, left: isMobile ? 0 : '50%', transform: isMobile ? 'none' : 'translateX(-50%)', width: 40, height: 1, background: tokens.accent, opacity: 0.6 }} />
            Discover exclusive promotional codes in our <span style={{ color: tokens.ink, fontWeight: 700 }}>BibleLover</span> editorial journal.
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductRow = (title, category) => {
    const rawItems = products.filter(p => p.category === category).slice(0, 8);
    if (rawItems.length === 0) return null;

    return (
      <div style={{ marginTop: 48 }}>
        <SectionTitle>{title}</SectionTitle>
        <div 
          style={{ 
            overflow: 'hidden', 
            position: 'relative',
            borderRadius: isMobile ? 12 : 16,
          }} 
          className="marquee-container"
        >
          <div 
            className="marquee-track"
            style={{ 
              display: 'flex',
              width: 'max-content',
            }}
          >
          {/* First Set */}
          <div style={{ display: 'flex', gap: 18, paddingRight: 18 }}>
            {rawItems.map(p => (
              <div key={`set1-${p.id}`} style={{ width: isMobile ? 160 : 210, flexShrink: 0 }}>
                <ProductCard product={p} onAddToCart={onAddToCart} onViewProduct={onViewProduct} wishlist={wishlist} onToggleWishlist={onToggleWishlist} isMobile={isMobile} />
              </div>
            ))}
          </div>
          {/* Duplicate Set for Infinite Scroll */}
          <div style={{ display: 'flex', gap: 18, paddingRight: 18 }}>
            {rawItems.map(p => (
              <div key={`set2-${p.id}`} style={{ width: isMobile ? 160 : 210, flexShrink: 0 }}>
                <ProductCard product={p} onAddToCart={onAddToCart} onViewProduct={onViewProduct} wishlist={wishlist} onToggleWishlist={onToggleWishlist} isMobile={isMobile} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

  const renderProductGrid = () => (
    <div key="product-grid" style={{ marginBottom: 48 }}>
        {renderProductRow('T-Shirts', 'T-Shirt')}
        {renderProductRow('Caps', 'Cap')}
        {renderProductRow('Jumpers', 'Jumper')}
        <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => onNavigate('shop')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '16px 36px',
              borderRadius: 999,
              border: `1px solid rgba(196,168,90,0.3)`,
              background: `linear-gradient(145deg, ${tokens.surface2} 0%, ${tokens.bg} 100%)`,
              color: tokens.ink,
              fontFamily: font,
              fontSize: 13,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
              transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
            onMouseEnter={e => {
               e.currentTarget.style.transform = 'translateY(-4px)';
               e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.25), 0 0 20px rgba(196,168,90,0.2)`;
               e.currentTarget.style.background = tokens.ink;
               e.currentTarget.style.color = tokens.bg;
               e.currentTarget.querySelector('svg').style.transform = 'translateX(4px)';
               e.currentTarget.querySelector('svg').style.stroke = tokens.bg;
            }}
            onMouseLeave={e => {
               e.currentTarget.style.transform = 'none';
               e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
               e.currentTarget.style.background = `linear-gradient(145deg, ${tokens.surface2} 0%, ${tokens.bg} 100%)`;
               e.currentTarget.style.color = tokens.ink;
               e.currentTarget.querySelector('svg').style.transform = 'none';
               e.currentTarget.querySelector('svg').style.stroke = tokens.ink;
            }}
          >
            <span>View More Products</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={tokens.ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.3s ease' }}>
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
    </div>
  );

  const renderScriptureBanner = () => (
    <div key="scripture-banner" style={{ 
        padding: isMobile ? '60px 24px' : '80px 48px', 
        marginBottom: 40,
        borderRadius: 32,
        background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1600&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <div style={{ position: 'absolute', inset: 0, background: tokens.bg, opacity: 0.7 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
            <div style={{ color: tokens.accent, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 24 }}>Verse of the Day</div>
            <h2 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 900, color: tokens.ink, lineHeight: 1.4, fontStyle: 'italic', marginBottom: 24, letterSpacing: '-0.02em' }}>
                "But seek first the kingdom of God and his righteousness, and all these things will be added to you."
            </h2>
            <div style={{ fontSize: 12, fontWeight: 700, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Matthew 6:33</div>
        </div>
    </div>
  );

  const renderTrivia = () => (
    <div
        id="trivia-challenge"
        key="trivia-challenge"
        style={{
          marginTop: 48,
          marginBottom: 48,
          borderRadius: isMobile ? 24 : 32,
          padding: isMobile ? '32px 24px' : '48px',
          background: `linear-gradient(145deg, ${challengeState === 'success' ? '#142a1f' : tokens.surface2} 0%, ${tokens.bg} 100%)`,
          border: `1px solid ${challengeState === 'success' ? tokens.success : 'rgba(196,168,90,0.15)'}`,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
          transition: 'all 0.6s ease',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', gap: isMobile ? 32 : 48, position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 999, background: challengeState === 'success' ? 'rgba(110,184,150,0.1)' : tokens.accentSubtle, border: `1px solid ${challengeState === 'success' ? tokens.success : 'rgba(196,168,90,0.2)'}`, marginBottom: 24, width: 'fit-content' }}>
               <span style={{ fontSize: 16 }} aria-hidden>{challengeState === 'success' ? '🌟' : '🏆'}</span>
               <span style={{ fontSize: 11, fontWeight: 800, color: challengeState === 'success' ? tokens.success : tokens.accent, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                 {challengeState === 'success' ? 'Reward Unlocked' : 'BibleLover Trivia'}
               </span>
            </div>
            
            <h2 style={{ fontFamily: "'Helvetica Neue', Helvetica, 'Arial Black', sans-serif", fontSize: isMobile ? 28 : 'clamp(28px, 4vw, 36px)', fontWeight: 900, color: tokens.ink, margin: '0 0 20px', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {challengeState === 'study' ? 'READ THE BLOG.' : challengeState === 'recall' ? 'ANSWER TO WIN.' : 'WISDOM CLAIMED.'} <br/>
              <span style={{ color: tokens.muted2, fontSize: isMobile ? 20 : 'inherit' }}>{challengeState === 'success' ? 'YOUR REWARD IS READY.' : 'EARN PREMIUM GEAR.'}</span>
            </h2>
            
            <p style={{ fontSize: 14, color: tokens.muted, lineHeight: 1.6, margin: '0 0 32px', maxWidth: 440 }}>
              {challengeState === 'success' 
                ? "Correct! You know your stuff. Click below to claim your free VERA product reward code."
                : "Answer the weekly question from our BibleLover editorial correctly to win a free premium VERA product."
              }
            </p>

            <div style={{ position: 'relative', paddingLeft: 24, borderLeft: `3px solid ${challengeState === 'success' ? tokens.success : tokens.accent}`, minHeight: 60, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {challengeState !== 'recall' ? (
                <>
                  <p style={{ fontFamily: font, fontSize: isMobile ? 18 : 20, fontWeight: 500, fontStyle: 'italic', color: tokens.ink, lineHeight: 1.5, margin: '0 0 12px' }}>
                    "According to our latest article, what should our garments speak before we do?"
                  </p>
                  <div style={{ fontSize: 12, color: tokens.accentMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Hint: It's a 5-letter word.</div>
                </>
              ) : (
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: 12, border: '1px dashed rgba(255,255,255,0.1)' }}>
                   <p style={{ fontSize: 14, color: tokens.muted, margin: 0 }}>Question active. Drop your answer below...</p>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(8px)', borderRadius: 24, padding: isMobile ? 24 : 32, border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 12px 32px rgba(0,0,0,0.2)' }}>
              {challengeState === 'study' && (
                <>
                  <div style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>Ready to answer?</div>
                  <button 
                    onClick={() => setChallengeState('recall')} 
                    style={{ width: '100%', padding: '16px 0', borderRadius: 12, background: tokens.ink, color: tokens.bg, fontSize: 13, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer', border: 'none', fontFamily: font, marginBottom: 16, transition: 'all 0.2s ease' }}
                  >
                    Submit Answer
                  </button>
                  <a href="#blog" style={{ display: 'block', textAlign: 'center', color: tokens.accent, fontSize: 12, fontWeight: 700, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Read Blog First →
                  </a>
                </>
              )}

              {challengeState === 'recall' && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                     <span style={{ fontSize: 13, fontWeight: 800, color: tokens.ink }}>Your Answer</span>
                     <button onClick={() => { setChallengeState('study'); setUserText(''); }} style={{ background: 'none', border: 'none', color: tokens.accent, fontSize: 11, fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>Back</button>
                  </div>
                  <input
                    autoFocus
                    value={userText}
                    onChange={e => setUserText(e.target.value)}
                    placeholder="Type your answer..."
                    style={{ width: '100%', padding: '16px', background: 'none', border: `1px solid ${tokens.accent}`, borderRadius: 16, color: tokens.ink, fontSize: 15, fontFamily: font, outline: 'none', boxSizing: 'border-box' }}
                  />
                </>
              )}

              {challengeState === 'success' && (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>🎉</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: tokens.success, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Perfect!</div>
                  <div style={{ background: 'rgba(110,184,150,0.1)', border: `1px dashed ${tokens.success}`, padding: '10px', borderRadius: 12, marginBottom: 20 }}>
                     <p style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, letterSpacing: '0.15em' }}>FREE-VERA-2026</p>
                  </div>
                  <button onClick={() => { setChallengeState('study'); setUserText(''); }} style={{ width: '100%', padding: '14px 0', borderRadius: 12, background: tokens.success, color: tokens.bg, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer', border: 'none', fontFamily: font }}>
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
    </div>
  );

  const renderPromoBanner = () => {
    const homeBanner = (banners || []).find(b => b.status === 'Active' && b.placement.includes('Home'));
    if (!homeBanner) return null;
    
    return (
      <div key="promo-banner" style={{ 
        marginBottom: 48, 
        marginTop: 48,
        borderRadius: 32, 
        height: isMobile ? 320 : 400, 
        background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url(${homeBanner.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isMobile ? '0 32px' : '0 80px',
        border: '1px solid rgba(255,255,255,0.1)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 40px 100px rgba(0,0,0,0.5)'
      }}>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 500 }}>
          <h2 style={{ fontSize: isMobile ? 32 : 56, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '-0.03em', margin: '0 0 12px', lineHeight: 1 }}>{homeBanner.title}</h2>
          <p style={{ fontSize: 18, color: tokens.muted2, marginBottom: 32, fontWeight: 500, lineHeight: 1.5 }}>{homeBanner.subtitle}</p>
          <button 
             onClick={() => window.location.href = homeBanner.link}
             style={{ padding: '16px 32px', borderRadius: 12, background: tokens.ink, color: tokens.bg, border: 'none', fontSize: 13, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', fontFamily: font }}
          >
             Shop the Drop
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 20px 56px' }}>
      <style>
        {`
          @keyframes scroll-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            animation: scroll-marquee 40s linear infinite;
            will-change: transform;
          }
          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
        `}
      </style>
      {sections.filter(s => s.status === 'Active').map((section) => {
          switch (section.type) {
              case 'Media Fullwidth': return renderHero();
              case 'Product Grid': return renderProductGrid();
              case 'Text Block': return renderScriptureBanner();
              case 'Blog Feature': return renderTrivia();
              case 'Promo Banner': return renderPromoBanner();
              default: return null;
          }
      })}
    </div>
  );
}
