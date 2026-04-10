import React, { useState, useEffect, useMemo } from 'react';
import { tokens, font } from '../tokens';
import ProductCard from '../components/ProductCard';
import { useLocalStorageState } from '../hooks/useLocalStorageState';

const FILTERS = ['All', '👕 T-Shirts', '🧥 Jumpers', '🧢 Caps', 'New arrivals', 'Best sellers', 'On sale'];
const PAGE_SIZE = 40;

function SectionTitle({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <span
        style={{
          width: 6,
          height: 24,
          borderRadius: 3,
          background: tokens.logoGradient,
          flexShrink: 0,
          opacity: 0.9,
        }}
      />
      <h1 style={{ fontFamily: font, fontSize: 22, fontWeight: 600, color: tokens.ink, margin: 0, letterSpacing: '-0.03em' }}>
        {children}
      </h1>
    </div>
  );
}

export default function ShopPage({ products, onAddToCart, onViewProduct, activeFilter, onFilterChange, wishlist, onToggleWishlist, isMobile }) {
  const [banners] = useLocalStorageState('vera_admin_cms_banners', []);
  const [pageNum, setPageNum] = useState(1);

  const shopBanner = (banners || []).find(b => b.status === 'Active' && b.placement === 'Shop Top');

  const filtered = useMemo(
    () =>
      products.filter(p => {
        if (activeFilter === 'All') return true;
        if (activeFilter === '🧥 Jumpers') return p.category === 'Jumper';
        if (activeFilter === '👕 T-Shirts') return p.category === 'T-Shirt';
        if (activeFilter === '🧢 Caps') return p.category === 'Cap';
        if (activeFilter === 'New arrivals') return p.badge === 'New';
        if (activeFilter === 'Best sellers') return p.badge === 'Bestseller';
        if (activeFilter === 'On sale') return p.badge === 'Sale' || p.oldPrice;
        return true;
      }),
    [products, activeFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  useEffect(() => {
    setPageNum(1);
  }, [activeFilter, products]);

  useEffect(() => {
    if (pageNum > totalPages) setPageNum(totalPages);
  }, [totalPages, pageNum]);

  const slice = filtered.slice((pageNum - 1) * PAGE_SIZE, pageNum * PAGE_SIZE);

  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, i) => i + 1), [totalPages]);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 20px 56px' }}>
      <SectionTitle>Shop tees, jumpers &amp; caps</SectionTitle>
      <p style={{ fontSize: 14, color: tokens.muted, marginBottom: 28, marginTop: 0 }}>
        Scripture-printed apparel — filter by category or pick a quick list.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12, alignItems: 'center' }}>
        {FILTERS.map(f => {
          const active = activeFilter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange(f)}
              style={{
                padding: '9px 16px',
                borderRadius: 999,
                border: `1px solid ${active ? 'rgba(196, 168, 90, 0.35)' : tokens.border}`,
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                background: active ? tokens.accentSubtle : tokens.surface,
                color: active ? tokens.accent : tokens.muted,
                fontFamily: font,
              }}
            >
              {f}
            </button>
          );
        })}
        <span style={{ marginLeft: 'auto', fontSize: 13, color: tokens.muted2 }}>{filtered.length} products</span>
      </div>

      {shopBanner && (
        <div style={{ 
          marginBottom: 32, 
          borderRadius: 24, 
          height: isMobile ? 240 : 300, 
          background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${shopBanner.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: isMobile ? '0 32px' : '0 60px',
          border: '1px solid rgba(255,255,255,0.1)',
          position: 'relative',
          overflow: 'hidden',
          animation: 'slideUp 0.6s ease'
        }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <h2 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '-0.02em', margin: '0 0 8px' }}>{shopBanner.title}</h2>
            <p style={{ fontSize: 16, color: tokens.muted2, marginBottom: 24, maxWidth: 400 }}>{shopBanner.subtitle}</p>
            <button 
              onClick={() => window.location.href = shopBanner.link}
              style={{ padding: '12px 24px', borderRadius: 12, background: tokens.ink, color: tokens.bg, border: 'none', fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer' }}
            >
              Explore Collection
            </button>
          </div>
          <style>{`@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(6, 1fr)', gap: 18, marginBottom: 36 }}>
        {slice.map(p => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onViewProduct={onViewProduct} wishlist={wishlist} onToggleWishlist={onToggleWishlist} isMobile={isMobile} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: tokens.muted }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🙏</div>
          <div style={{ fontFamily: font, fontSize: 18, fontWeight: 600, marginBottom: 8, color: tokens.ink }}>No products found</div>
          <div style={{ fontSize: 14 }}>Try another filter or clear search</div>
        </div>
      )}

      {filtered.length > 0 && totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
          {pageNumbers.map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setPageNum(p)}
              style={{
                minWidth: 40,
                height: 40,
                borderRadius: '50%',
                border: pageNum === p ? 'none' : `1px solid ${tokens.border}`,
                cursor: 'pointer',
                fontFamily: font,
                fontSize: 14,
                fontWeight: pageNum === p ? 600 : 500,
                background: pageNum === p ? tokens.accent : tokens.surface2,
                color: pageNum === p ? tokens.accentText : tokens.muted,
              }}
            >
              {p}
            </button>
          ))}
          {pageNum < totalPages && (
            <button
              type="button"
              onClick={() => setPageNum(n => Math.min(totalPages, n + 1))}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginLeft: 8,
                padding: '10px 16px',
                borderRadius: 999,
                border: `1px solid ${tokens.border}`,
                background: tokens.surface,
                color: tokens.ink,
                fontFamily: font,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Next
              <span aria-hidden>→</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
