import React, { useState } from 'react';
import { tokens, font } from '../tokens';
import { PRODUCTS, FALLBACK_IMAGES } from '../data/products';

const TrashIcon = ({ size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const EmptyCartIcon = () => (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke={tokens.muted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 24, opacity: 0.8 }}>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

const QuantitySelector = ({ qty, onDecrease, onIncrease }) => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    background: tokens.surface2, 
    borderRadius: 14, 
    padding: '4px',
    border: `1px solid ${tokens.borderStrong}`
  }}>
    <button 
      onClick={onDecrease}
      style={{ 
        width: 32, height: 32, borderRadius: 10, background: 'none', border: 'none', 
        color: tokens.ink, fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' 
      }}
    >
      −
    </button>
    <span style={{ fontSize: 14, fontWeight: 700, minWidth: 32, textAlign: 'center', color: tokens.ink }}>{qty}</span>
    <button 
      onClick={onIncrease}
      style={{ 
        width: 32, height: 32, borderRadius: 10, background: 'none', border: 'none', 
        color: tokens.ink, fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' 
      }}
    >
      +
    </button>
  </div>
);

export default function CartPage({ cart, onQtyChange, onRemove, onNavigate, isMobile }) {
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? +((subtotal * 0.1).toFixed(2)) : 0;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 7.99;
  const total = +(subtotal - discount + shipping).toFixed(2);

  const handlePromo = (e) => {
    e.preventDefault();
    if (promo.toUpperCase() === 'FAITH10') {
      setPromoApplied(true);
      setPromo('');
    }
  };

  const getProductImage = (id) => FALLBACK_IMAGES[id % FALLBACK_IMAGES.length];

  if (cart.length === 0) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: tokens.bg }}>
        <div style={{ maxWidth: 460, textAlign: 'center', padding: '0 24px' }}>
          <EmptyCartIcon />
          <h2 style={{ fontSize: isMobile ? 32 : 42, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 12, letterSpacing: '-0.02em' }}>Your bag is <span style={{ color: tokens.muted }}>empty.</span></h2>
          <p style={{ fontSize: 16, color: tokens.muted2, marginBottom: 32, fontWeight: 500 }}>Limited core drops and essentials are waiting for you.</p>
          <button
            onClick={() => onNavigate('shop')}
            onMouseEnter={e => {
              e.currentTarget.style.background = tokens.accent;
              e.currentTarget.style.color = tokens.accentText;
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = tokens.ink;
              e.currentTarget.style.color = tokens.bg;
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            style={{
              background: tokens.ink, color: tokens.bg, fontSize: 14, fontWeight: 900, textTransform: 'uppercase',
              padding: '18px 40px', borderRadius: 16, border: 'none', cursor: 'pointer', fontFamily: font,
              letterSpacing: '0.05em', transition: 'all 0.2s ease', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: tokens.bg, minHeight: '100vh', paddingTop: isMobile ? 80 : 120, paddingBottom: 100 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        
        {/* Cart Header */}
        <div style={{ marginBottom: 48, borderBottom: `1px solid ${tokens.border}`, paddingBottom: 32 }}>
          <h1 style={{ fontSize: isMobile ? 36 : 56, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.04em', margin: 0, color: tokens.ink }}>
            Your <span style={{ color: tokens.accent }}>Bag</span>
            <span style={{ fontSize: 16, fontWeight: 500, color: tokens.muted, marginLeft: 16, verticalAlign: 'middle', textTransform: 'none', letterSpacing: '0' }}>
              ({cart.reduce((sum, i) => sum + i.qty, 0)} items)
            </span>
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 380px', gap: 60, alignItems: 'flex-start' }}>
          
          {/* Main List Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {cart.map(item => (
              <div
                key={item.key}
                style={{
                  display: 'flex', gap: 20, paddingBottom: 24, borderBottom: `1px solid ${tokens.border}`,
                  transition: 'opacity 0.2s ease'
                }}
              >
                {/* Product Photo */}
                <div style={{ width: isMobile ? 100 : 140, height: isMobile ? 120 : 160, borderRadius: 12, overflow: 'hidden', background: tokens.surface2, flexShrink: 0, border: `1px solid ${tokens.border}` }}>
                  <img 
                    src={getProductImage(item.id)} 
                    alt={item.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                {/* Details Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                    <h3 style={{ fontSize: isMobile ? 18 : 22, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </h3>
                    <p style={{ fontSize: isMobile ? 16 : 20, fontWeight: 800, color: tokens.ink, margin: 0 }}>${item.price}</p>
                  </div>
                  <p style={{ fontSize: 12, fontWeight: 700, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>{item.ref}</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: tokens.muted2, marginBottom: 'auto' }}>{item.variant}</p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                    <QuantitySelector 
                      qty={item.qty} 
                      onDecrease={() => onQtyChange(item.key, -1)} 
                      onIncrease={() => onQtyChange(item.key, 1)} 
                    />
                    <button 
                      onClick={() => onRemove(item.key)}
                      style={{ background: 'none', border: 'none', color: tokens.muted, cursor: 'pointer', padding: 8, display: 'flex', alignItems: 'center', transition: 'color 0.2s ease' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                      onMouseLeave={e => e.currentTarget.style.color = tokens.muted}
                    >
                      <TrashIcon size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Usually Bought With... */}
            <div style={{ marginTop: 48, borderTop: `1px solid ${tokens.border}`, paddingTop: 32 }}>
               <h3 style={{ fontSize: 16, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 20 }}>Usually Bought With...</h3>
               <div className="no-scrollbar" style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 16 }}>
                   {PRODUCTS.filter(p => !cart.find(c => c.id === p.id)).slice(0, 4).map(product => (
                      <div key={product.id} style={{ width: 140, flexShrink: 0, cursor: 'pointer' }} onClick={() => onNavigate('product/' + product.id)}>
                         <div style={{ width: 140, height: 160, borderRadius: 12, overflow: 'hidden', background: tokens.surface2, border: `1px solid ${tokens.border}`, marginBottom: 12 }}>
                            <img src={getProductImage(product.id)} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                         </div>
                         <p style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', margin: '0 0 4px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</p>
                         <p style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, margin: 0 }}>${product.price}</p>
                      </div>
                   ))}
               </div>
            </div>
          </div>

          {/* Checkout Side Sidebar */}
          <div style={{ position: 'sticky', top: 120 }}>
            <div style={{ 
              background: 'rgba(24, 24, 27, 0.4)', 
              backdropFilter: 'blur(30px)', 
              WebkitBackdropFilter: 'blur(30px)', 
              borderRadius: 24, 
              padding: '32px', 
              border: `1px solid ${tokens.borderStrong}`,
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
            }}>
              <h2 style={{ fontSize: 20, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 24, letterSpacing: '0.05em' }}>Summary</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: tokens.muted2, fontWeight: 500 }}>
                   <span>Subtotal</span>
                   <span style={{ color: tokens.ink }}>${subtotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: tokens.success, fontWeight: 700 }}>
                    <span>Discount (FAITH10)</span>
                    <span>−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: tokens.muted2, fontWeight: 500 }}>
                   <span>Shipping</span>
                   <span style={{ color: tokens.ink }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
              </div>

              <div style={{ height: 1, background: tokens.border, marginBottom: 20 }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                <span style={{ fontSize: 18, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink }}>Total</span>
                <span style={{ fontSize: 28, fontWeight: 900, color: tokens.accent }}>${total.toFixed(2)}</span>
              </div>

              {/* Promo Form */}
              {!promoApplied && (
                <form onSubmit={handlePromo} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                   <input 
                     value={promo}
                     onChange={e => setPromo(e.target.value)}
                     placeholder="PROMO CODE"
                     style={{ 
                       flex: 1, height: 44, background: tokens.surface, borderRadius: 12, border: `1px solid ${tokens.border}`,
                       color: tokens.ink, padding: '0 16px', fontSize: 12, fontWeight: 800, fontFamily: font, outline: 'none'
                     }}
                   />
                   <button 
                     type="submit"
                     style={{ 
                       background: tokens.surface3, color: tokens.ink, borderRadius: 12, border: `1px solid ${tokens.borderStrong}`,
                       padding: '0 16px', fontSize: 11, fontWeight: 800, cursor: 'pointer', fontFamily: font
                     }}
                   >
                     APPLY
                   </button>
                </form>
              )}

              <button
                onClick={() => onNavigate('checkout')}
                style={{
                  width: '100%', height: 60, borderRadius: 16, background: tokens.ink, color: tokens.bg,
                  fontSize: 15, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em',
                  border: 'none', cursor: 'pointer', fontFamily: font, transition: 'all 0.2s ease',
                  boxShadow: '0 15px 30px rgba(0,0,0,0.4)', marginBottom: 16
                }}
                onMouseEnter={e => { e.currentTarget.style.background = tokens.accent; e.currentTarget.style.color = tokens.accentText; }}
                onMouseLeave={e => { e.currentTarget.style.background = tokens.ink; e.currentTarget.style.color = tokens.bg; }}
              >
                Checkout Now →
              </button>

              <button
                onClick={() => onNavigate('shop')}
                style={{
                  width: '100%', background: 'none', border: 'none', color: tokens.muted2,
                  fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                  cursor: 'pointer', fontFamily: font, textDecoration: 'underline'
                }}
              >
                Back to Shop
              </button>

              <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center', gap: 16, opacity: 0.6 }}>
                 <p style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase' }}>Secure Payments</p>
                 <span style={{ fontSize: 10, color: tokens.muted }}>·</span>
                 <p style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase' }}>Global Shipping</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
