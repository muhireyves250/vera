import React, { useState } from 'react';
import { tokens } from '../tokens';
import { GlassContainer, ToastContainer } from '../components/admin/ProComponents';

const WishlistItem = ({ item, isMobile, onRemove, onAddToCart }) => (
  <div style={{ 
    background: 'rgba(255, 255, 255, 0.02)', 
    borderRadius: 16, 
    border: `1px solid ${tokens.border}`,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    transition: 'all 0.2s ease',
    overflow: 'hidden',
    position: 'relative'
  }}
  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = tokens.accent; }}
  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = tokens.border; }}
  >
    <div style={{ width: '100%', height: 180, borderRadius: 10, background: tokens.surface2, flexShrink: 0, overflow: 'hidden' }}>
        <img src={item.image || `https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&q=80`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>

    <div style={{ flex: 1 }}>
       <h4 style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, textTransform: 'uppercase', margin: '0 0 4px 0' }}>{item.name}</h4>
       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: tokens.accent, margin: 0 }}>{item.price}</p>
          {item.lowStock && <span style={{ fontSize: 8, fontWeight: 900, color: '#f87171', textTransform: 'uppercase', background: 'rgba(248, 113, 113, 0.1)', padding: '2px 6px', borderRadius: 4 }}>Low Stock</span>}
       </div>
    </div>

    <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
       <button 
         onClick={() => onAddToCart(item)}
         style={{ 
           flex: 1, background: tokens.ink, color: tokens.bg, border: 'none', padding: '10px', borderRadius: 8, 
           fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', transition: 'transform 0.1s' 
         }}
         onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
         onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
       >Move to Cart</button>
       <button 
         onClick={onRemove}
         style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.muted, padding: '10px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
         onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.3)'; }}
         onMouseLeave={e => { e.currentTarget.style.color = tokens.muted; e.currentTarget.style.borderColor = tokens.border; }}
       >
         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
       </button>
    </div>
  </div>
);

export default function WishlistPage({ wishlist, onToggleWishlist, onAddToCart, isMobile, onNavigate }) {
  const [toasts, setToasts] = useState([]);
  
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAddToCart = (item) => {
    onAddToCart(item);
    addToast(`${item.name} moved to cart`, 'success');
  };

  const handleBulkMove = () => {
    wishlist.forEach(item => onAddToCart(item));
    addToast(`Moved ${wishlist.length} items to cart.`, 'success');
  };

  const handleRemove = (item) => {
    onToggleWishlist(item);
    addToast(`Removed ${item.name}`, 'notice');
  };

  return (
    <GlassContainer>
      <ToastContainer toasts={toasts} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexShrink: 0 }}>
         <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.02em' }}>Wishlist</h2>
            <p style={{ color: tokens.muted2, fontSize: 12, margin: 0 }}>Your collection of saved pieces ({wishlist.length}).</p>
         </div>
         {wishlist.length > 0 && (
           <button onClick={handleBulkMove} style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '10px 20px', borderRadius: 10, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer' }}>Move All to Cart</button>
         )}
      </div>

      <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto' }}>
        {wishlist.length > 0 ? (
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
             {wishlist.map(item => (
               <WishlistItem key={item.id} item={item} isMobile={isMobile} onRemove={() => handleRemove(item)} onAddToCart={handleAddToCart} />
             ))}
           </div>
        ) : (
           <div style={{ textAlign: 'center', padding: 64, border: `1px dashed rgba(255,255,255,0.06)`, borderRadius: 20, background: 'rgba(255,255,255,0.01)' }}>
              <p style={{ color: tokens.muted, fontSize: 13, fontWeight: 600 }}>Your collection folder is currently empty.</p>
              <button onClick={() => onNavigate('shop')} style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', marginTop: 16, cursor: 'pointer' }}>Begin Collecting</button>
           </div>
        )}
      </div>
    </GlassContainer>
  );
}
