import React, { useState } from 'react';
import { tokens, font } from '../tokens';
import { FALLBACK_IMAGES } from '../data/products';

export default function CheckoutPage({ cart, user, onNavigate, isMobile, onClearCart, onAddOrder }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 7.99;
  const total = +(subtotal + shipping).toFixed(2);

  const handleNext = () => setStep(prev => prev + 1);

  const handleCheckout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrderComplete(true);
      if (cart.length > 0) {
        onAddOrder({
          id: `VR-${Math.floor(100000 + Math.random() * 900000)}`,
          item: cart.length === 1 ? cart[0].name : `${cart.length} Items`,
          price: `$${total.toFixed(2)}`,
          status: 'Processing',
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })
        });
        onClearCart();
      }
    }, 2000);
  };

  const inputStyle = {
    width: '100%', height: 48, background: tokens.surface, borderRadius: 12, border: `1px solid ${tokens.border}`,
    color: tokens.ink, padding: '0 16px', fontSize: 14, fontFamily: font, outline: 'none', marginBottom: 16, boxSizing: 'border-box'
  };

  if (orderComplete) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: tokens.bg }}>
        <div style={{ textAlign: 'center', maxWidth: 460, padding: 24 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: tokens.success, color: tokens.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 8 }}>Order Confirmed</h1>
          <p style={{ color: tokens.muted2, marginBottom: 32 }}>Your exclusive pieces are being prepared for shipment.</p>
          <button onClick={() => onNavigate('orders')} style={{ background: tokens.ink, color: tokens.bg, padding: '16px 32px', borderRadius: 12, border: 'none', fontWeight: 800, cursor: 'pointer', fontFamily: font, textTransform: 'uppercase' }}>View My Orders</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: tokens.bg, minHeight: '100vh', paddingTop: isMobile ? 80 : 120, paddingBottom: 100 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr', gap: 60 }}>
        
        {/* Left Side: Forms */}
        <div>
          <h1 style={{ fontSize: isMobile ? 28 : 36, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 32, letterSpacing: '-0.02em' }}>Checkout</h1>
          
          <div style={{ display: 'flex', gap: 16, marginBottom: 40 }}>
            {['Shipping', 'Payment', 'Review'].map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: step >= i + 1 ? 1 : 0.4 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: step >= i + 1 ? tokens.ink : tokens.surface3, color: step >= i + 1 ? tokens.bg : tokens.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>{i + 1}</div>
                <span style={{ fontSize: 14, fontWeight: 700, color: tokens.ink }}>{s}</span>
                {i < 2 && <div style={{ width: 20, height: 1, background: tokens.border }} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: tokens.ink, marginBottom: 24 }}>Shipping Information</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <input placeholder="First Name" style={inputStyle} defaultValue={user?.name?.split(' ')[0] || ''} />
                <input placeholder="Last Name" style={inputStyle} defaultValue={user?.name?.split(' ')[1] || ''} />
              </div>
              <input placeholder="Email Address" style={inputStyle} defaultValue={user?.email || ''} />
              <input placeholder="Street Address" style={inputStyle} defaultValue="123 Verse St" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <input placeholder="City" style={inputStyle} defaultValue="Kigali" />
                <input placeholder="ZIP Code" style={inputStyle} defaultValue="0000" />
              </div>
              <button onClick={handleNext} style={{ width: '100%', height: 56, background: tokens.ink, color: tokens.bg, borderRadius: 12, border: 'none', fontWeight: 900, fontSize: 16, textTransform: 'uppercase', cursor: 'pointer', fontFamily: font, marginTop: 16 }}>Continue to Payment</button>
            </div>
          )}

          {step === 2 && (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: tokens.ink, marginBottom: 24 }}>Payment Method</h2>
              <div style={{ border: `1px solid ${tokens.accent}`, background: tokens.surface, borderRadius: 12, padding: 16, marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', border: `4px solid ${tokens.accent}`, background: tokens.bg }} />
                  <span style={{ fontWeight: 800, color: tokens.ink }}>Credit Card</span>
                </div>
                <input placeholder="Card Number" style={inputStyle} defaultValue="**** **** **** 4242" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <input placeholder="MM/YY" style={inputStyle} defaultValue="05/28" />
                  <input placeholder="CVC" style={inputStyle} defaultValue="***" />
                </div>
              </div>
              <button onClick={handleNext} style={{ width: '100%', height: 56, background: tokens.ink, color: tokens.bg, borderRadius: 12, border: 'none', fontWeight: 900, fontSize: 16, textTransform: 'uppercase', cursor: 'pointer', fontFamily: font }}>Review Order</button>
            </div>
          )}

          {step === 3 && (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: tokens.ink, marginBottom: 24 }}>Review & Submit</h2>
              <div style={{ background: tokens.surface2, borderRadius: 16, padding: 24, marginBottom: 24, border: `1px solid ${tokens.border}` }}>
                <p style={{ color: tokens.muted2, fontSize: 14, marginBottom: 8, fontWeight: 700 }}>Shipping To</p>
                <p style={{ color: tokens.ink, fontWeight: 500, marginBottom: 16 }}>Yves Developer<br/>123 Verse St, Kigali, 0000</p>
                <p style={{ color: tokens.muted2, fontSize: 14, marginBottom: 8, fontWeight: 700 }}>Payment</p>
                <p style={{ color: tokens.ink, fontWeight: 500 }}>Visa ending in 4242</p>
              </div>
              <button onClick={handleCheckout} disabled={loading} style={{ width: '100%', height: 56, background: tokens.accent, color: tokens.accentText, borderRadius: 12, border: 'none', fontWeight: 900, fontSize: 16, textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: font, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
            </div>
          )}

        </div>

        {/* Right Side: Order Summary */}
        <div>
          <div style={{ background: tokens.surface2, borderRadius: 24, padding: 32, border: `1px solid ${tokens.border}`, position: 'sticky', top: 120 }}>
            <h3 style={{ fontSize: 18, fontWeight: 900, color: tokens.ink, marginBottom: 24, textTransform: 'uppercase' }}>Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24, maxHeight: 300, overflowY: 'auto' }}>
              {cart.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 12 }}>
                  <div style={{ width: 60, height: 75, background: tokens.surface, borderRadius: 8, overflow: 'hidden' }}>
                    <img src={FALLBACK_IMAGES[item.id % FALLBACK_IMAGES.length]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 800, color: tokens.ink, margin: '0 0 4px' }}>{item.name}</p>
                    <p style={{ fontSize: 12, color: tokens.muted2, margin: '0 0 4px' }}>{item.variant} x{item.qty}</p>
                    <p style={{ fontSize: 14, fontWeight: 800, color: tokens.ink }}>${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ borderTop: `1px solid ${tokens.border}`, paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: tokens.muted2, fontSize: 14 }}><p>Subtotal</p><p>${subtotal.toFixed(2)}</p></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: tokens.muted2, fontSize: 14 }}><p>Shipping</p><p>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</p></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: tokens.ink, fontSize: 18, fontWeight: 900, marginTop: 12, borderTop: `1px solid ${tokens.border}`, paddingTop: 16 }}><p>Total</p><p>${total.toFixed(2)}</p></div>
            </div>
          </div>
        </div>

      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
