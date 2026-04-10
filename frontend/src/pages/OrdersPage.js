import React, { useState } from 'react';
import { tokens, font } from '../tokens';
import { GlassContainer } from '../components/admin/ProComponents';

const OrderRow = ({ order, isMobile, onNavigate }) => {
  const [showTrack, setShowTrack] = React.useState(false);

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: 12, 
        border: `1px solid ${tokens.border}`,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        transition: 'all 0.1s',
        position: 'relative',
        zIndex: 2
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'; }}
      >
        <div style={{ width: 32, height: 32, borderRadius: 8, background: tokens.surface2, flexShrink: 0, overflow: 'hidden' }}>
            <img src={`https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&q=80`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'luminosity' }} />
        </div>

        <div style={{ flex: 2 }}>
           <p style={{ fontSize: 8, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase' }}>#{order.id}</p>
           <h4 style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, textTransform: 'uppercase' }}>{order.item}</h4>
        </div>

        {!isMobile && (
          <div style={{ flex: 1 }}>
             <p style={{ fontSize: 8, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', marginBottom: 4 }}>Status</p>
             <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 40, height: 4, background: tokens.surface3, borderRadius: 2, overflow: 'hidden' }}>
                   <div style={{ 
                     height: '100%', 
                     width: order.status === 'Shipped' ? '75%' : '25%', 
                     background: tokens.accent 
                   }} />
                </div>
                <span style={{ fontSize: 10, fontWeight: 800, color: tokens.ink }}>{order.status}</span>
             </div>
          </div>
        )}

        <div style={{ textAlign: 'right', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 16 }}>
           <div>
              <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink }}>{order.price}</p>
              <p style={{ fontSize: 9, color: tokens.muted, fontWeight: 500 }}>{order.date}</p>
           </div>
           <button 
             onClick={() => setShowTrack(!showTrack)}
             style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '6px 12px', borderRadius: 8, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}
           >
             {showTrack ? 'Close' : 'Track'}
           </button>
        </div>
      </div>

      {showTrack && (
        <div style={{ 
          background: 'rgba(255,255,255,0.01)', margin: '-8px 8px 0', padding: '20px 16px 12px', 
          borderRadius: '0 0 12px 12px', border: `1px solid ${tokens.border}`, borderTop: 'none',
          animation: 'slideDown 0.3s ease-out forwards'
        }}>
           <style>{`@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <p style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase' }}>Last Location: Kigali Sorting Facility</p>
              <button 
                onClick={() => onNavigate('support')}
                style={{ background: 'none', border: 'none', color: tokens.accent, fontSize: 9, fontWeight: 800, textTransform: 'uppercase', cursor: 'pointer' }}
              >
                Problem with Order?
              </button>
           </div>
           <div style={{ height: 2, background: tokens.surface3, position: 'relative' }}>
              <div style={{ position: 'absolute', left: '75%', top: -3, width: 8, height: 8, borderRadius: '50%', background: tokens.accent }} />
           </div>
        </div>
      )}
    </div>
  );
};

export default function OrdersPage({ orders, isMobile, onNavigate }) {
  const [activeTab, setActiveTab] = useState('All');
  
  const filteredOrders = activeTab === 'All' ? orders : orders.filter(o => o.status === activeTab);

  const stats = [
    { label: 'Total Orders', value: orders.length },
    { label: 'Processing', value: orders.filter(o => o.status === 'Processing').length },
    { label: 'Total Value', value: '$' + orders.reduce((sum, o) => sum + parseFloat(o.price.replace(/[^0-9.-]+/g,"")), 0).toFixed(2) }
  ];

  return (
    <GlassContainer>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexShrink: 0 }}>
         <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.02em' }}>Orders Log</h2>
            <p style={{ color: tokens.muted2, fontSize: 12, margin: 0 }}>Collection history and active shipment tracking.</p>
         </div>
         <button onClick={() => onNavigate('shop')} style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '10px 20px', borderRadius: 10, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer' }}>New Piece</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 24, flexShrink: 0 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 14, padding: '12px 16px', border: `1px solid rgba(255,255,255,0.04)` }}>
            <p style={{ color: tokens.muted2, fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>{s.label}</p>
            <span style={{ fontSize: 18, fontWeight: 900, color: tokens.ink }}>{s.value}</span>
          </div>
        ))}
      </div>

      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['All', 'Processing', 'Shipped', 'Delivered'].map(tab => (
           <button 
            key={tab}
            onClick={() => setActiveTab(tab)} 
            style={{ 
              background: 'none', border: 'none', padding: '0 4px 12px 4px', 
              borderBottom: activeTab === tab ? `2px solid ${tokens.accent}` : '2px solid transparent', 
              color: activeTab === tab ? tokens.ink : tokens.muted2, 
              fontSize: 10, fontWeight: 900, textTransform: 'uppercase', 
              letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s ease'
            }}
           >
             {tab}
           </button>
         ))}
      </div>

      <div className="no-scrollbar" style={{ display: 'flex', flexDirection: 'column', overflowY: 'auto', flex: 1 }}>
        {filteredOrders.map(order => (
          <OrderRow key={order.id} order={order} isMobile={isMobile} onNavigate={onNavigate} />
        ))}
        {filteredOrders.length > 0 && activeTab === 'All' && (
            <div style={{ marginTop: 24, padding: 32, borderRadius: 20, border: `1px dashed rgba(255,255,255,0.06)`, textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
               <p style={{ fontSize: 12, color: tokens.muted, fontWeight: 600, margin: 0 }}>End of verified collection history.</p>
            </div>
        )}
        {filteredOrders.length === 0 && (
           <div style={{ padding: 64, textAlign: 'center', background: 'rgba(255,255,255,0.01)', borderRadius: 20, border: `1px dashed rgba(255,255,255,0.06)` }}>
              <p style={{ fontSize: 13, color: tokens.muted, fontWeight: 600, margin: 0 }}>No orders found for this category.</p>
           </div>
        )}
      </div>
    </GlassContainer>
  );
}
