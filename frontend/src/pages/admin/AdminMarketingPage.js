import React, { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import { tokens, font } from '../../tokens';
import { useLocalStorageState } from '../../hooks/useLocalStorageState';
import { 
  GlassContainer, 
  ProStyles, 
  ToastContainer,
  ProSectionHeader,
  ProModal,
  ProField,
  Toggle,
  StatusDot,
  ProConfirmModal
} from '../../components/admin/ProComponents';

const MOCK_PROMOS = [
  { id: 'PRM-8822', code: 'VERA-PREVIEW-10', type: 'Percentage', value: 10, status: 'Active', usage: 45, limit: 100, minSpend: 50, collection: 'All' },
  { id: 'PRM-8819', code: 'PRO-FULFILL-X', type: 'Shipping', value: 0, status: 'Active', usage: 12, limit: 500, minSpend: 150, collection: 'Bottoms' },
  { id: 'PRM-8815', code: 'WINTER-RESET', type: 'Fixed', value: 50, status: 'Expired', usage: 50, limit: 50, minSpend: 200, collection: 'Outerwear' },
];

export default function AdminMarketingPage() {
  const { searchQuery } = useOutletContext();
  const [promos, setPromos] = useLocalStorageState('vera_admin_promos_pro', MOCK_PROMOS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [toasts, setToasts] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, id: null });
  
  const [formData, setFormData] = useState({
    code: '',
    type: 'Percentage',
    value: '',
    limit: '100',
    minSpend: '0',
    collection: 'All Drops'
  });

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const handleGenerateCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = 'VERA-';
    for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    setFormData({ ...formData, code: result });
    addToast('High-entropy protocol generated', 'notice');
  };

  const handleSave = () => {
    if (!formData.code || !formData.value && formData.type !== 'Shipping') {
        addToast('Protocol validation failed', 'error');
        return;
    }
    const newPromo = {
        id: `PRM-${Math.floor(1000 + Math.random() * 9000)}`,
        code: formData.code.toUpperCase(),
        type: formData.type,
        value: Number(formData.value),
        status: 'Active',
        usage: 0,
        limit: Number(formData.limit) || 9999,
        minSpend: Number(formData.minSpend) || 0,
        collection: formData.collection
    };
    setPromos([newPromo, ...promos]);
    setIsModalOpen(false);
    setFormData({ code: '', type: 'Percentage', value: '', limit: '100', minSpend: '0', collection: 'All Drops' });
    addToast(`${newPromo.code} activated globally`);
  };

  const toggleStatus = (id) => {
    setPromos(prev => prev.map(p => p.id === id ? { ...p, status: p.status === 'Active' ? 'Expired' : 'Active' } : p));
    addToast('Promotion status synchronised', 'notice');
  };

  const deletePromo = (id) => {
    setPromos(prev => prev.filter(p => p.id !== id));
    setConfirmDelete({ isOpen: false, id: null });
    addToast('Promotion node decommissioned', 'notice');
  };

  const filteredPromos = useMemo(() => {
    return promos.filter(p => {
        const matchSearch = p.code.toLowerCase().includes(searchQuery?.toLowerCase() || '');
        const matchTab = activeTab === 'all' || 
                        (activeTab === 'active' && p.status === 'Active') ||
                        (activeTab === 'expired' && p.status === 'Expired');
        return matchSearch && matchTab;
    });
  }, [promos, searchQuery, activeTab]);

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      <ProConfirmModal 
        isOpen={confirmDelete.isOpen}
        onClose={() => setConfirmDelete({ isOpen: false, id: null })}
        title="Decommission Promotion"
        message="This will permanently disable the promotional protocol. Active customer carts will no longer apply this discount."
        onConfirm={() => deletePromo(confirmDelete.id)}
        confirmText="Deactivate Protocol"
      />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Marketing Hub</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>Campaign engineering and conversion intelligence.</p>
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="save-button-pro"
            style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em' }}
        >
            Generate Protocol
        </button>
      </div>

      {/* STATS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 24, flexShrink: 0 }}>
         {[
            { label: 'Live Campaigns', value: promos.filter(p => p.status === 'Active').length, icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', color: tokens.accent },
            { label: 'Conversion Volume', value: '1.2k', icon: 'M12 20V10M18 20V4M6 20v-4', color: tokens.success },
            { label: 'Fiscal Savings', value: '$4.2k', icon: 'M12 1v22m11-17h-11m11 6h-11M1 5l11-4 11 4M1 19l11 4 11-4', color: tokens.ink }
         ].map((stat, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 8px 0' }}>{stat.label}</p>
                    <p style={{ fontSize: 28, fontWeight: 900, color: tokens.ink, margin: 0, letterSpacing: '-0.04em' }}>{stat.value}</p>
                </div>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={stat.icon}/></svg>
                </div>
            </div>
         ))}
      </div>

      {/* TABS */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['all', 'active', 'expired'].map(tab => (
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
             {tab === 'all' ? 'All Protocols' : tab === 'active' ? 'Live Campaigns' : 'Archived Log'}
           </button>
         ))}
      </div>

      <GlassContainer>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Discount Protocol</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Classification</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Usage Engineering</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Target Mapping</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Management</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredPromos.map(promo => (
                        <tr key={promo.id} className="item-row" style={{ borderBottom: `1px solid rgba(255,255,255,0.04)`, transition: 'all 0.2s ease' }}>
                            <td style={{ padding: '16px' }}>
                                <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0', letterSpacing: '0.05em' }}>{promo.code}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <StatusDot status={promo.status === 'Active' ? 'Online' : 'Offline'} />
                                    <span style={{ fontSize: 9, fontWeight: 900, color: promo.status === 'Active' ? tokens.success : tokens.muted2, textTransform: 'uppercase' }}>{promo.status}</span>
                                </div>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tokens.accent, marginBottom: 8 }}>
                                    {promo.type === 'Percentage' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>}
                                    {promo.type === 'Fixed' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>}
                                    {promo.type === 'Shipping' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="1" y="3" width="15" height="13"/><polyline points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>}
                                </div>
                                <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: 0 }}>{promo.type === 'Shipping' ? 'Free Shipping' : promo.type === 'Percentage' ? `${promo.value}% Off` : `$${promo.value} Off`}</p>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <div style={{ width: 140 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                        <span style={{ fontSize: 10, fontWeight: 900, color: tokens.ink }}>{promo.usage} / {promo.limit}</span>
                                        <span style={{ fontSize: 10, fontWeight: 900, color: tokens.muted2 }}>{Math.round((promo.usage / promo.limit) * 100)}%</span>
                                    </div>
                                    <div style={{ height: 6, background: 'rgba(255,255,255,0.03)', borderRadius: 3, overflow: 'hidden' }}>
                                        <div style={{ width: `${(promo.usage / promo.limit) * 100}%`, height: '100%', background: (promo.usage / promo.limit) > 0.8 ? '#ef4444' : tokens.accent, transition: 'all 0.5s ease' }} />
                                    </div>
                                </div>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <p style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0' }}>{promo.collection}</p>
                                <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>Min Spend: ${promo.minSpend}</p>
                            </td>
                            <td style={{ padding: '16px', textAlign: 'right' }}>
                                <div style={{ display: 'inline-flex', gap: 12 }}>
                                    <button onClick={() => toggleStatus(promo.id)} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 10, padding: '8px 16px', fontSize: 10, fontWeight: 900, color: tokens.ink, cursor: 'pointer', textTransform: 'uppercase' }}>
                                        {promo.status === 'Active' ? 'Expire' : 'Activate'}
                                    </button>
                                    <button onClick={() => setConfirmDelete({ isOpen: true, id: promo.id })} style={{ background: 'rgba(239, 68, 68, 0.05)', border: 'none', borderRadius: 10, padding: 8, color: '#ef4444', cursor: 'pointer' }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </GlassContainer>

      {/* PROMOTION EDITOR */}
      <ProModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Generate Promotion Protocol"
        subtitle="Configure high-fidelity conversion multipliers."
        maxWidth={720}
        confirmText="Activate & Deploy"
        onConfirm={handleSave}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: 32 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <ProSectionHeader title="Identification" subtitle="Branded protocol identifiers." />
                <div style={{ position: 'relative' }}>
                    <ProField label="Discount Logic Code">
                        <input 
                            type="text" 
                            className="pro-input" 
                            placeholder="e.g. VERA-DROP-X" 
                            value={formData.code} 
                            onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
                            style={{ fontWeight: 900, letterSpacing: '0.05em' }}
                        />
                    </ProField>
                    <button onClick={handleGenerateCode} style={{ position: 'absolute', right: 12, bottom: 8, background: `${tokens.accent}12`, border: `1px solid ${tokens.accent}44`, color: tokens.accent, fontSize: 8, fontWeight: 900, textTransform: 'uppercase', padding: '4px 8px', borderRadius: 4, cursor: 'pointer' }}>Generate Branded</button>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <ProField label="Campaign Type">
                        <select className="pro-input" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                            <option value="Percentage">Percentage (%)</option>
                            <option value="Fixed">Fixed Amount ($)</option>
                            <option value="Shipping">Free Shipping</option>
                        </select>
                    </ProField>
                    {formData.type !== 'Shipping' && (
                        <ProField label={formData.type === 'Percentage' ? 'Reduction (%)' : 'Amount ($)'}>
                            <input type="number" className="pro-input" value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} />
                        </ProField>
                    )}
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <ProSectionHeader title="Targeting & Limits" subtitle="Advanced usage and threshold logic." />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <ProField label="Usage Limit">
                        <input type="number" className="pro-input" value={formData.limit} onChange={e => setFormData({...formData, limit: e.target.value})} />
                    </ProField>
                    <ProField label="Min Threshold ($)">
                        <input type="number" className="pro-input" value={formData.minSpend} onChange={e => setFormData({...formData, minSpend: e.target.value})} />
                    </ProField>
                </div>
                <ProField label="Manifest Mapping (Collection)">
                    <select className="pro-input" value={formData.collection} onChange={e => setFormData({...formData, collection: e.target.value})}>
                        <option>All Drops</option>
                        <option>New Arrivals</option>
                        <option>Outerwear</option>
                        <option>Accessories</option>
                    </select>
                </ProField>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 16, padding: 16 }}>
                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 12px 0' }}>Validation Analytics</p>
                    <div style={{ display: 'flex', gap: 12 }}>
                        <div style={{ flex: 1, height: 4, background: (formData.value > 0 || formData.type === 'Shipping') ? tokens.success : 'rgba(255,255,255,0.05)', borderRadius: 2 }} />
                        <div style={{ flex: 1, height: 4, background: formData.code.length > 3 ? tokens.success : 'rgba(255,255,255,0.05)', borderRadius: 2 }} />
                        <div style={{ flex: 1, height: 4, background: formData.limit > 0 ? tokens.success : 'rgba(255,255,255,0.05)', borderRadius: 2 }} />
                    </div>
                </div>
            </div>
        </div>
      </ProModal>

      <style>{`
        .item-row:hover { background: rgba(255,255,255,0.02) !important; }
        .pro-input { background: rgba(255,255,255,0.03) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: 12px !important; padding: 12px 16px !important; color: ${tokens.ink} !important; font-family: ${font} !important; font-size: 13px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; }
      `}</style>
    </div>
  );
}
