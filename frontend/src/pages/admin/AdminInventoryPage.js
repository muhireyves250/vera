import React, { useState, useEffect } from 'react';
import { tokens, font } from '../../tokens';
import { PRODUCTS } from '../../data/products';

export default function AdminInventoryPage() {
  const [inventory, setInventory] = useState(PRODUCTS.map(p => ({
    id: p.id,
    name: p.name,
    sku: `VR-${p.id.toString().padStart(4, '0')}`,
    kigaliStock: Math.floor(Math.random() * 50),
    globalStock: Math.floor(Math.random() * 200),
    status: Math.random() > 0.8 ? 'Low Stock' : 'In Stock'
  })));

  const [syncing, setSyncing] = useState(false);

  // Mock real-time WebSocket sync
  useEffect(() => {
    const interval = setInterval(() => {
      setInventory(prev => prev.map(item => {
        // Randomly deduct stock to simulate live purchases
        if (Math.random() > 0.9 && item.globalStock > 0) {
          const newStock = item.globalStock - 1;
          return {
            ...item,
            globalStock: newStock,
            status: newStock < 10 ? 'Low Stock' : 'In Stock'
          };
        }
        return item;
      }));
    }, 5000); // Check every 5s

    return () => clearInterval(interval);
  }, []);

  const handleManualSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 800);
  };

  const totalStock = inventory.reduce((acc, curr) => acc + curr.kigaliStock + curr.globalStock, 0);
  const lowStockCount = inventory.filter(i => i.status === 'Low Stock').length;

  return (
    <div style={{ animation: 'fadeIn 0.3s ease', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexShrink: 0, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <h1 style={{ fontSize: 20, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, margin: 0, letterSpacing: '-0.02em' }}>Inventory Control</h1>
            {syncing ? (
              <span style={{ fontSize: 9, fontWeight: 800, color: tokens.accent, background: 'rgba(220,180,120,0.1)', padding: '3px 8px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 5, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <span className="pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: tokens.accent, display: 'inline-block' }} />
                Syncing...
              </span>
            ) : (
              <span style={{ fontSize: 9, fontWeight: 800, color: tokens.success, background: 'rgba(52,211,153,0.1)', padding: '3px 8px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 5, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: tokens.success, display: 'inline-block' }} />
                Live
              </span>
            )}
          </div>
          <p style={{ color: tokens.muted2, fontSize: 11, margin: '2px 0 0 0' }}>Real-time facility tracking.</p>
        </div>
        
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={handleManualSync} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.05)', color: tokens.ink, border: `1px solid rgba(255,255,255,0.1)`, padding: '8px 14px', borderRadius: 10, fontSize: 10, fontWeight: 800, cursor: 'pointer', fontFamily: font, textTransform: 'uppercase', letterSpacing: '0.05em', transition: 'all 0.2s' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: syncing ? 'rotate(180deg)' : 'none', transition: 'transform 0.4s ease' }}><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
            Sync
          </button>
        </div>
      </div>

      {/* WAREHOUSE METRICS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 16, flexShrink: 0 }}>
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 18px', position: 'relative', overflow: 'hidden' }}>
          <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Total System Stock</p>
          <p style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, margin: 0 }}>{totalStock.toLocaleString()}</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 18px', position: 'relative', overflow: 'hidden' }}>
          <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Low Stock Alerts</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <p style={{ fontSize: 20, fontWeight: 900, color: tokens.destructive, margin: 0 }}>{lowStockCount}</p>
            {lowStockCount > 0 && <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: tokens.destructive, display: 'inline-block' }} />}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg, rgba(220,180,120,0.1) 0%, rgba(220,180,120,0.02) 100%)', border: `1px solid rgba(220,180,120,0.2)`, borderRadius: 14, padding: '14px 18px', position: 'relative', overflow: 'hidden' }}>
          <p style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Est. Deductions (24h)</p>
          <p style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, margin: 0 }}>-42 Units</p>
        </div>
      </div>

      {/* DATA TABLE */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%)', 
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        borderRadius: 20, border: `1px solid rgba(255,255,255,0.08)`, 
        flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0,
        overflow: 'hidden'
      }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,0,0,0.2)' }}>
          <h2 style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Live Stock Registry</h2>
          <div style={{ position: 'relative' }}>
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 10, top: 9, color: tokens.muted }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
             <input type="text" placeholder="Search SKU..." style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '6px 12px 6px 30px', color: tokens.ink, fontSize: 12, fontFamily: font, outline: 'none', width: 160 }} />
          </div>
        </div>

        <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ position: 'sticky', top: 0, background: 'rgba(12,12,14,0.95)', backdropFilter: 'blur(10px)', zIndex: 2 }}>
              <tr>
                <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', width: '35%' }}>Product / SKU</th>
                <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Kigali Facility</th>
                <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Global Dist.</th>
                <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item, i) => (
                <tr key={item.id} style={{ borderBottom: `1px solid rgba(255,255,255,0.03)`, background: item.status === 'Low Stock' ? 'rgba(248,113,113,0.02)' : 'transparent', transition: 'background 0.2s ease' }}>
                  <td style={{ padding: '12px 20px' }}>
                    <p style={{ fontWeight: 800, color: tokens.ink, fontSize: 12, margin: '0 0 2px 0' }}>{item.name}</p>
                    <p style={{ fontSize: 10, color: tokens.muted, margin: 0, fontFamily: 'monospace' }}>{item.sku}</p>
                  </td>
                  <td style={{ padding: '12px 20px' }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: tokens.ink }}>{item.kigaliStock}</span>
                  </td>
                  <td style={{ padding: '12px 20px' }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: tokens.ink }}>{item.globalStock}</span>
                  </td>
                  <td style={{ padding: '12px 20px', textAlign: 'right' }}>
                    <span style={{ 
                      fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', padding: '4px 8px', borderRadius: 20,
                      background: item.status === 'Low Stock' ? 'rgba(248,113,113,0.1)' : 'rgba(52,211,153,0.1)',
                      color: item.status === 'Low Stock' ? tokens.destructive : tokens.success,
                      border: `1px solid ${item.status === 'Low Stock' ? 'rgba(248,113,113,0.2)' : 'rgba(52,211,153,0.2)'}`
                    }}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.2); } 100% { opacity: 1; transform: scale(1); } }
        .pulse-dot { animation: pulse 2s infinite ease-in-out; }
      `}</style>
    </div>
  );
}
