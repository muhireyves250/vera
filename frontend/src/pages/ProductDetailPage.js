import React, { useState, useEffect } from 'react';
import { tokens, font } from '../tokens';
import { PRODUCTS, FALLBACK_IMAGES } from '../data/products';

const animations = `
  @keyframes proFadeInUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes proPulse {
    0% { box-shadow: 0 0 0 0 rgba(196,168,90, 0.3); }
    70% { box-shadow: 0 0 0 6px rgba(196,168,90, 0); }
    100% { box-shadow: 0 0 0 0 rgba(196,168,90, 0); }
  }
  @keyframes imageFloat {
    0% { transform: translateY(0px) scale(1.02); }
    50% { transform: translateY(-3px) scale(1.02); }
    100% { transform: translateY(0px) scale(1.02); }
  }
  .pro-glass-panel {
    background: rgba(18, 18, 22, 0.65);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05);
  }
  .pro-text-gradient {
    background: linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .pro-button-hover {
    transition: all 0.2s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .pro-button-hover:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
  }
  .pro-button-hover:active:not(:disabled) {
    transform: translateY(0);
  }
  
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  
  textarea:focus, input:focus {
    outline: 1px solid rgba(196,168,90,0.8);
  }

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
`;

function Stars({ rating, size = 11 }) {
  return (
    <span style={{ color: tokens.accent, fontSize: size, filter: 'drop-shadow(0 0 2px rgba(196,168,90,0.5))' }}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

export default function ProductDetailPage({ product, onAddToCart, onNavigate, isMobile }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [added, setAdded] = useState(false);
  const [loaded, setLoaded] = useState(false);
  
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, [product.id]);

  const imgIndex = (product.id ? Number(product.id) - 1 : 0) % FALLBACK_IMAGES.length;
  const initialImageUrl = product.image || FALLBACK_IMAGES[imgIndex];
  const [imgSrc, setImgSrc] = useState(initialImageUrl);

  const handleAdd = () => {
    onAddToCart(product, `${selectedColor} · Size: ${selectedSize}`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setReviewSubmitting(true);
    setTimeout(() => {
      setReviewSubmitting(false);
      setShowReviewModal(false);
      alert('Review successfully submitted to VERA moderation!');
    }, 1200);
  };

  // Sleek, refined Pro mobile properties (compact, single-screen experience)
  const sizes = {
    title: isMobile ? 22 : 28,
    price: isMobile ? 16 : 20,
    desc: isMobile ? 10 : 11,
    pillPad: isMobile ? '4px 10px' : '6px 12px',
    pillFont: isMobile ? 9 : 10,
    circleSize: isMobile ? 28 : 32,
    btnPad: isMobile ? '8px 0' : '10px 0',
    btnFont: isMobile ? 10 : 11,
    gap: isMobile ? 10 : 14,
    boxPad: isMobile ? '8px 12px' : '10px 14px',
  };

  return (
    <div className="no-scrollbar" style={{ 
      position: 'relative',
      zIndex: 1,
      width: '100%', 
      maxWidth: 1200, 
      margin: '0 auto', 
      padding: isMobile ? '12px 14px 20px' : '60px 24px 80px', 
      minHeight: 'auto',
      display: 'block', 
      fontFamily: font,
      boxSizing: 'border-box',
      overflowX: 'hidden'
    }}>
      <style>{animations}</style>

      {/* Back Navigation */}
      <button
        type="button"
        onClick={() => onNavigate('shop')}
        className="pro-button-hover"
        style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', 
          cursor: 'pointer', fontSize: isMobile ? 10 : 10, color: tokens.muted2, borderRadius: 999,
          padding: isMobile ? '4px 12px' : '4px 12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em',
          width: 'fit-content', marginBottom: isMobile ? 12 : 16, display: 'flex', alignItems: 'center', gap: 6,
          backdropFilter: 'blur(10px)',
        }}
      >
        <span style={{ fontSize: isMobile ? 12 : 12 }}>←</span> Back
      </button>

      {/* Main Split Section - Responsive Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: isMobile ? 24 : 40, 
        alignItems: 'start',
        opacity: loaded ? 1 : 0,
        transform: loaded ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
        marginBottom: isMobile ? 24 : 40,
        width: '100%',
        boxSizing: 'border-box',
      }}>
        
        {/* Left: Premium Image Showcase (Responsive Width/Height) */}
        <div style={{ width: '100%', maxWidth: isMobile ? 320 : 480, margin: '0 auto' }}>
          <div
            className="pro-glass-panel"
            style={{
              width: '100%',
              aspectRatio: isMobile ? '1/1' : '4/5',
              maxHeight: isMobile ? '35vh' : 'auto', 
              borderRadius: isMobile ? 16 : 24,
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 1, 
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: isMobile ? 14 : 22, overflow: 'hidden', position: 'relative', background: tokens.surface }}>
               <img 
                 src={imgSrc} 
                 alt={product.name}
                 onError={() => setImgSrc(FALLBACK_IMAGES[0])}
                 style={{ 
                   width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                   animation: 'imageFloat 20s ease-in-out infinite alternate',
                   transformOrigin: 'center center'
                 }}
               />
               <div style={{ 
                 position: 'absolute', inset: 0, 
                 background: 'linear-gradient(to top, rgba(9,9,11,0.9) 0%, rgba(9,9,11,0.05) 30%, transparent 100%)',
                 pointerEvents: 'none'
               }} />
               
               <div style={{ position: 'absolute', top: isMobile ? 8 : 12, left: isMobile ? 8 : 12, display: 'flex', gap: 6 }}>
                  <div style={{ 
                    background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)',
                    padding: isMobile ? '2px 6px' : '3px 8px', borderRadius: 999, fontSize: isMobile ? 7 : 8, fontWeight: 900, color: tokens.bg, textTransform: 'uppercase', letterSpacing: '0.15em'
                  }}>VERA Core</div>
               </div>

               <div style={{ position: 'absolute', bottom: isMobile ? 12 : 16, left: isMobile ? 12 : 16, right: isMobile ? 12 : 16 }}>
                  <p style={{ fontSize: isMobile ? 7 : 9, color: tokens.accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 2, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>Premium Layout</p>
                  <p style={{ fontSize: isMobile ? 9 : 11, fontWeight: 600, fontStyle: 'italic', color: tokens.muted2, margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>"{product.verse}"</p>
               </div>
            </div>
          </div>
        </div>

        {/* Right: Product Info & Actions - Scales dynamically */}
        <div style={{ width: '100%', boxSizing: 'border-box' }}>
          <div style={{ animation: 'proFadeInUp 0.4s ease 0.1s both' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? 8 : 6 }}>
               <h1 className="pro-text-gradient" style={{ 
                 fontSize: sizes.title, fontWeight: 900, 
                 lineHeight: 1.1, margin: 0, letterSpacing: '-0.02em',
                 textTransform: 'uppercase'
               }}>
                 {product.name}
               </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: isMobile ? 12 : 16 }}>
              <span style={{ fontSize: sizes.price, fontWeight: 900, color: tokens.ink, letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(255,255,255,0.1)' }}>${product.price}</span>
              {product.oldPrice && <span style={{ fontSize: sizes.desc, fontWeight: 700, color: tokens.muted2, textDecoration: 'line-through' }}>${product.oldPrice}</span>}
              <div style={{ width: 1, height: sizes.price/1.5, background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Stars rating={5} />
                <span style={{ fontSize: sizes.pillFont, fontWeight: 800, color: tokens.muted }}>(128)</span>
              </div>
            </div>

            {/* Pro Scripture Box */}
            <div className="pro-glass-panel" style={{ borderRadius: 12, padding: sizes.boxPad, marginBottom: sizes.gap, borderLeft: '3px solid ' + tokens.accent }}>
              <p style={{ fontSize: sizes.desc, fontStyle: 'italic', color: tokens.ink, lineHeight: 1.5, margin: '0 0 6px 0', opacity: 0.9 }}>
                "{product.fullVerse}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                 <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, rgba(196,168,90,0.3) 0%, transparent 100%)' }} />
                 <span style={{ fontSize: sizes.pillFont, color: tokens.accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em' }}>{product.ref}</span>
              </div>
            </div>

            <p style={{ fontSize: sizes.desc, color: tokens.muted2, lineHeight: 1.6, marginBottom: isMobile ? 16 : 20, fontWeight: 500 }}>
              {product.description} Crafted with precision stitching and heavy-gauge material, securing quality and durability.
            </p>

            {/* Interactions Area */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: sizes.gap, marginBottom: isMobile ? 16 : 24 }}>
              {/* Color Selector */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
                  <span style={{ fontSize: sizes.pillFont, fontWeight: 900, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Colorway</span>
                  <span style={{ fontSize: sizes.pillFont+1, fontWeight: 800, color: tokens.ink }}>{selectedColor}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {product.colors.map(c => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className="pro-button-hover"
                      style={{
                        padding: sizes.pillPad, borderRadius: 8, fontSize: sizes.pillFont, cursor: 'pointer', fontFamily: font, fontWeight: 800,
                        background: selectedColor === c ? tokens.ink : 'rgba(255,255,255,0.03)',
                        color: selectedColor === c ? tokens.bg : tokens.muted2,
                        border: '1px solid ' + (selectedColor === c ? tokens.ink : 'rgba(255,255,255,0.1)'),
                        boxShadow: selectedColor === c ? '0 2px 8px rgba(255,255,255,0.1)' : 'none',
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
                  <span style={{ fontSize: sizes.pillFont, fontWeight: 900, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Sizing</span>
                  <a href="#" style={{ fontSize: sizes.pillFont, fontWeight: 700, color: tokens.accent, textDecoration: 'underline', opacity: 0.8 }}>Size Guide</a>
                </div>
                <div style={{ display: 'flex', gap: isMobile ? 10 : 6, flexWrap: 'wrap' }}>
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className="pro-button-hover"
                      style={{
                        minWidth: s === 'One Size' ? 'auto' : sizes.circleSize, height: sizes.circleSize, padding: s === 'One Size' ? '0 16px' : 0,
                        borderRadius: 8, fontSize: sizes.pillFont, cursor: 'pointer', fontFamily: font, fontWeight: 900,
                        background: selectedSize === s ? tokens.ink : 'rgba(255,255,255,0.03)',
                        color: selectedSize === s ? tokens.bg : tokens.muted2,
                        border: '1px solid ' + (selectedSize === s ? tokens.ink : 'rgba(255,255,255,0.1)'),
                        boxShadow: selectedSize === s ? '0 2px 8px rgba(255,255,255,0.1)' : 'none',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: isMobile ? 8 : 10, flexDirection: 'row' }}>
              <button
                onClick={handleAdd}
                disabled={product.soldOut}
                className={product.soldOut ? '' : "pro-button-hover"}
                style={{
                  flex: 1.5, padding: sizes.btnPad, borderRadius: 10, 
                  background: product.soldOut ? 'rgba(255,255,255,0.05)' : (added ? tokens.success : tokens.accent),
                  color: product.soldOut ? tokens.muted2 : tokens.bg, 
                  fontSize: sizes.btnFont, fontWeight: 900, border: 'none',
                  cursor: product.soldOut ? 'not-allowed' : 'pointer', fontFamily: font, textTransform: 'uppercase', letterSpacing: '0.05em',
                  boxShadow: product.soldOut ? 'none' : (added ? '0 4px 15px rgba(52,211,153,0.3)' : '0 4px 15px rgba(196,168,90,0.3)'),
                  animation: added ? '' : 'proPulse 2s infinite'
                }}
              >
                {product.soldOut ? 'Sold Out' : (added ? '✓ Item Added' : 'Add to Cart')}
              </button>
              <button
                disabled={product.soldOut}
                className={product.soldOut ? '' : "pro-button-hover"}
                style={{
                  flex: 1, padding: sizes.btnPad, borderRadius: 10, 
                  background: 'rgba(255,255,255,0.03)', 
                  color: product.soldOut ? tokens.muted2 : tokens.ink,
                  fontSize: sizes.btnFont, fontWeight: 900, border: '1px solid rgba(255,255,255,0.1)', 
                  cursor: product.soldOut ? 'not-allowed' : 'pointer', fontFamily: font,
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                  backdropFilter: 'blur(10px)'
                }}
              >
                Buy now
              </button>
            </div>
            {/* Guarantee mini items */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: isMobile ? 16 : 16, marginTop: isMobile ? 12 : 16, opacity: 0.6 }}>
               <span style={{ fontSize: isMobile ? 8 : 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}>🛡️ Lifetime Garment</span>
               <span style={{ fontSize: isMobile ? 8 : 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}>🌍 Global Shipping</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Sell & Content (scrolled below the viewport) */}
      <div style={{ animation: 'proFadeInUp 0.6s ease 0.2s both' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div>
                <h2 style={{ fontSize: isMobile ? 24 : 18, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, letterSpacing: '-0.02em', margin: '0 0 6px 0' }}>Community Feedback</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 2 }}><Stars rating={5} size={isMobile ? 14 : 11} /></div>
                  <span style={{ fontSize: isMobile ? 14 : 11, fontWeight: 900, color: tokens.ink }}>4.9 Average</span>
                  <div style={{ width: 3, height: 3, borderRadius: '50%', background: tokens.muted }} />
                  <span style={{ fontSize: isMobile ? 13 : 10, color: tokens.muted2, fontWeight: 600 }}>128 Verified</span>
                </div>
            </div>
            <button onClick={() => setShowReviewModal(true)} className="pro-button-hover" style={{ background: 'rgba(255,255,255,0.05)', color: tokens.ink, border: '1px solid rgba(255,255,255,0.1)', padding: isMobile ? '12px 24px' : '8px 16px', borderRadius: 8, fontSize: isMobile ? 12 : 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', fontFamily: font }}>
              Write Review
            </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: isMobile ? 20 : 16, marginBottom: isMobile ? 60 : 40, width: '100%', boxSizing: 'border-box' }}>
            {[
                { name: "David M.", title: "Exceeded Expectations", body: "The heavyweight cotton feels incredibly premium. I love the subtle scripture reference on the hem. The craftsmanship is undeniable.", rating: 5, date: "2 days ago" },
                { name: "Sarah J.", title: "My new favorite piece", body: "Wore this right out of the package and received three compliments immediately. The fit is perfect.", rating: 5, date: "1 week ago" }
            ].map((rev, idx) => (
                <div key={idx} className="pro-glass-panel" style={{ borderRadius: 12, padding: isMobile ? 20 : 16, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                          <div style={{ width: isMobile ? 36 : 28, height: isMobile ? 36 : 28, borderRadius: '50%', background: tokens.surface, border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isMobile ? 12 : 10, fontWeight: 900, color: tokens.ink }}>{rev.name[0]}</div>
                          <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                                <span style={{ fontSize: isMobile ? 14 : 11, fontWeight: 800, color: tokens.ink }}>{rev.name}</span>
                                <span style={{ fontSize: isMobile ? 9 : 8, color: tokens.success, fontWeight: 900, background: 'rgba(52,211,153,0.15)', padding: '2px 6px', borderRadius: 999, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Verified</span>
                              </div>
                              <span style={{ fontSize: isMobile ? 11 : 9, color: tokens.muted }}>{rev.date}</span>
                          </div>
                      </div>
                      <Stars rating={rev.rating} size={isMobile ? 12 : 10} />
                    </div>
                    <h4 style={{ fontSize: isMobile ? 15 : 12, fontWeight: 900, color: tokens.ink, margin: '0 0 6px 0' }}>{rev.title}</h4>
                    <p style={{ fontSize: isMobile ? 14 : 11, color: tokens.muted2, lineHeight: 1.5, margin: 0, flex: 1 }}>"{rev.body}"</p>
                </div>
            ))}
        </div>

        {/* Complete the Look Cross-Sell */}
        <div className="marquee-container" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 30, width: '100%', overflow: 'hidden', position: 'relative', boxSizing: 'border-box' }}>
          <h2 style={{ fontSize: isMobile ? 22 : 18, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, letterSpacing: '-0.02em', marginBottom: 20, textAlign: 'center' }}>Explore VERA Core</h2>
          <div className="marquee-track" style={{ display: 'flex', width: 'max-content', paddingBottom: 16 }}>
            {[0, 1].map((set) => (
              <div key={set} style={{ display: 'flex', gap: 16, paddingRight: 16 }}>
                {PRODUCTS.filter(p => p.id !== product.id).slice(0, 5).map(relProd => (
                    <div key={relProd.id} className="pro-button-hover" style={{ width: isMobile ? 140 : 180, flexShrink: 0, cursor: 'pointer' }} onClick={() => onNavigate('product/' + relProd.id)}>
                        <div className="pro-glass-panel" style={{ width: '100%', aspectRatio: '4/5', borderRadius: 12, overflow: 'hidden', marginBottom: 12, padding: 1 }}>
                          <div style={{ width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden', position: 'relative' }}>
                            <img src={relProd.image || FALLBACK_IMAGES[(relProd.id - 1) % FALLBACK_IMAGES.length]} alt={relProd.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%)' }} />
                          </div>
                        </div>
                        <div style={{ padding: '0 4px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                            <p style={{ fontSize: isMobile ? 10 : 8, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.15em', margin: 0 }}>{relProd.category}</p>
                            <p style={{ fontSize: isMobile ? 14 : 11, fontWeight: 900, color: tokens.ink, margin: 0 }}>${relProd.price}</p>
                          </div>
                          <p style={{ fontSize: isMobile ? 16 : 12, fontWeight: 800, color: tokens.ink, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{relProd.name}</p>
                        </div>
                    </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Review Modal */}
      {showReviewModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)',
          padding: 24, animation: 'proFadeInUp 0.3s ease'
        }}>
          <div className="pro-glass-panel" style={{
            width: '100%', maxWidth: 440, borderRadius: 24, padding: 32, position: 'relative'
          }}>
             <button onClick={() => setShowReviewModal(false)} style={{ position:'absolute', top: 24, right: 24, background: 'transparent', border:'none', color: tokens.muted2, fontSize: 16, cursor: 'pointer', fontFamily: font }}>✕</button>
             <h3 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, margin: '0 0 8px 0', letterSpacing: '-0.02em', fontFamily: font }}>Write a Review</h3>
             <p style={{ fontSize: 13, color: tokens.muted2, marginBottom: 24, fontFamily: font }}>Share your premium experience with the community.</p>
             
             <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 28, color: tokens.accent, cursor: 'pointer' }}>★</span>)}
                </div>
                <input required placeholder="Review Title" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: 16, borderRadius: 12, color: tokens.ink, fontFamily: font, fontSize: 14 }} />
                <textarea required placeholder="Your feedback..." rows={4} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: 16, borderRadius: 12, color: tokens.ink, fontFamily: font, fontSize: 14, resize: 'none' }} />
                <button type="submit" disabled={reviewSubmitting} className="pro-button-hover" style={{
                  background: tokens.ink, color: tokens.bg, border: 'none', padding: 16, borderRadius: 12, fontSize: 14, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: reviewSubmitting ? 'not-allowed' : 'pointer', marginTop: 8, fontFamily: font
                }}>
                  {reviewSubmitting ? 'Submitting...' : 'Post Review'}
                </button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
