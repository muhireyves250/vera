import React, { useState } from 'react';
import { tokens, font } from '../tokens';
import { FALLBACK_IMAGES } from '../data/products';

function statusDisplay(product) {
  if (product.soldOut) return { text: 'Sold Out', dot: false, tone: 'soldout' };
  if (product.badge === 'Sale') return { text: 'Sale', dot: false, tone: 'sale' };
  if (product.badge === 'New') return { text: 'New', dot: true, tone: 'live' };
  if (product.badge === 'Bestseller') return { text: 'Bestseller', dot: true, tone: 'live' };
  return { text: 'In stock', dot: true, tone: 'live' };
}

export default function ProductCard({ product, onAddToCart, onViewProduct, onToggleWishlist, wishlist = [], compact, isMobile }) {
  const [added, setAdded] = useState(false);
  const status = statusDisplay(product);
  const brand = product.brand || 'VERA';
  const material = product.material || product.category;
  
  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAdd = e => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleWishlist = e => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  const badgeBg = status.tone === 'soldout' ? tokens.surface3 : (status.tone === 'sale' ? tokens.badgeSale : 'rgba(255,255,255,0.08)');
  const dotColor = status.tone === 'sale' ? tokens.accentMuted : tokens.success;
  const badgeColor = status.tone === 'soldout' ? '#ef4444' : tokens.ink;
  
  const imgIndex = (product.id ? Number(product.id) - 1 : 0) % FALLBACK_IMAGES.length;
  const initialImageUrl = product.image || FALLBACK_IMAGES[imgIndex];
  const [imgSrc, setImgSrc] = useState(initialImageUrl);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onViewProduct(product)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onViewProduct(product); } }}
      style={{
        position: 'relative',
        background: tokens.surface,
        border: `1px solid transparent`,
        borderRadius: isMobile ? 12 : 16,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.18s ease, box-shadow 0.18s ease',
        flexShrink: 0,
        width: compact ? 260 : '100%',
        maxWidth: compact ? 260 : 'none',
        minHeight: isMobile ? 220 : (compact ? 240 : 280),
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
      onMouseEnter={e => {
        if (!isMobile) {
          e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
          e.currentTarget.style.boxShadow = `0 30px 60px -12px rgba(0,0,0,0.5), 0 18px 36px -18px rgba(0,0,0,0.5), 0 0 20px -10px ${tokens.accent}`;
          const img = e.currentTarget.querySelector('.card-img');
          if (img) {
            img.style.transform = 'scale(1.12) translateY(-2%)';
            img.style.filter = 'brightness(1.1) saturate(1.1)';
          }
          const overlay = e.currentTarget.querySelector('.card-overlay');
          if (overlay) overlay.style.opacity = '1';
        }
      }}
      onMouseLeave={e => {
        if (!isMobile) {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.boxShadow = 'none';
          const img = e.currentTarget.querySelector('.card-img');
          if (img) {
            img.style.transform = 'scale(1)';
            img.style.filter = 'brightness(1) saturate(1)';
          }
          const overlay = e.currentTarget.querySelector('.card-overlay');
          if (overlay) overlay.style.opacity = '0.75';
        }
      }}
    >
      {/* Full Bleed Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
        <img 
          className="card-img"
          src={imgSrc} 
          alt={product.name}
          onError={() => setImgSrc(FALLBACK_IMAGES[0])}
          style={{ 
            width: '100%', 
            height: '110%', 
            top: '-5%',
            position: 'absolute',
            objectFit: 'cover', 
            display: 'block', 
            transition: 'transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1), filter 0.8s ease' 
          }}
        />
        <div 
          className="card-overlay"
          style={{ 
            position: 'absolute', bottom: 0, left: 0, width: '100%', height: '85%', 
            background: 'linear-gradient(to top, rgba(9,9,11,1) 0%, rgba(9,9,11,0.85) 45%, transparent 100%)',
            transition: 'opacity 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)',
            opacity: 0.75
          }} 
        />
      </div>

      {/* Wishlist Toggle Heart */}
      <button 
        onClick={handleWishlist}
        style={{ 
          position: 'absolute', top: isMobile ? 8 : 12, right: isMobile ? 8 : 12, zIndex: 3, 
          background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: `1px solid rgba(255,255,255,0.2)`, 
          width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
          cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
      >
        <svg 
          width="16" height="16" viewBox="0 0 24 24" 
          fill={isWishlisted ? tokens.accent : 'none'} 
          stroke={isWishlisted ? tokens.accent : tokens.ink} 
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <span style={{ 
        position: 'absolute', top: isMobile ? 8 : 12, left: isMobile ? 8 : 12, display: 'inline-flex', alignItems: 'center', gap: 5, 
        fontSize: isMobile ? 9 : 11, fontWeight: 700, padding: isMobile ? '4px 8px' : '6px 11px', borderRadius: 999, 
        background: badgeBg, color: badgeColor, fontFamily: font, border: `1px solid ${tokens.border}`, zIndex: 2, backdropFilter: 'blur(4px)' 
      }}>
        {status.dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />}
        {status.text}
      </span>

      <div style={{ boxSizing: 'border-box', padding: isMobile ? '8px 12px 12px' : '12px 16px 16px', position: 'relative', zIndex: 1, width: '100%' }}>
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: tokens.muted, marginBottom: 8 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2 4 7v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7l-8-5Z" /></svg>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{material}</span>
          </div>
        )}

        <h3 style={{ 
          fontFamily: font, fontSize: isMobile ? 14 : 16, fontWeight: 600, color: tokens.ink, lineHeight: 1.2, 
          margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' 
        }}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 4 : 8, minWidth: 0 }}>
            <span style={{ 
              width: 22, height: 22, borderRadius: '50%', background: tokens.logoGradient, color: tokens.accentText, 
              fontSize: 10, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 
            }}>V</span>
            {!isMobile && <span style={{ fontSize: 11, fontWeight: 600, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.04em' }}>VERA</span>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
            <span style={{ fontSize: isMobile ? 14 : 15, fontWeight: 700, color: tokens.ink, letterSpacing: '-0.02em' }}>${product.price}</span>
          </div>
        </div>

        <div style={{ marginTop: isMobile ? 12 : 18 }}>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.soldOut}
            onMouseEnter={e => {
              if (!product.soldOut && !added) {
                e.currentTarget.style.background = tokens.accent;
                e.currentTarget.style.color = tokens.accentText;
                e.currentTarget.style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={e => {
              if (!product.soldOut && !added) {
                e.currentTarget.style.background = tokens.ink;
                e.currentTarget.style.color = tokens.bg;
                e.currentTarget.style.transform = 'none';
              }
            }}
            style={{ 
              width: '100%', padding: isMobile ? '10px 0' : '12px 0', borderRadius: 10, border: 'none', 
              background: product.soldOut ? 'transparent' : (added ? tokens.success : tokens.ink), 
              color: product.soldOut ? '#ef4444' : (added ? tokens.bg : tokens.bg), 
              fontSize: isMobile ? 11 : 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', 
              cursor: product.soldOut ? 'not-allowed' : 'pointer', fontFamily: "'Helvetica Neue', system-ui", transition: 'all 0.2s ease',
              border: product.soldOut ? `1px dashed ${tokens.border}` : 'none'
            }}
          >
            {product.soldOut ? 'Sold Out' : (added ? '✓' : isMobile ? 'Add' : '+ Add to cart')}
          </button>
        </div>
      </div>
    </article>
  );
}
