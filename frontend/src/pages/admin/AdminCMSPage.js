import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { tokens, font } from '../../tokens';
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
import { useLocalStorageState } from '../../hooks/useLocalStorageState';

const INITIAL_SECTIONS = [
  { id: 1, name: 'Hero Video Banner', type: 'Media Fullwidth', status: 'Active', density: 'High', mobile: 'Optimized' },
  { id: 2, name: 'New Arrivals Carousel', type: 'Product Grid', status: 'Active', density: 'High', mobile: 'Optimized' },
  { id: 3, name: 'Verse of the Day Feature', type: 'Text Block', status: 'Active', density: 'Low', mobile: 'Optimized' },
  { id: 4, name: 'Streetwear x Faith Editorial', type: 'Blog Feature', status: 'Draft', density: 'Medium', mobile: 'Pending' },
];

const INITIAL_GLOBAL = {
  siteName: 'VERA',
  announcement: { enabled: true, text: 'FREE WORLDWIDE SHIPPING ON ORDERS OVER $150' },
  tagline: 'Premium Streetwear x Eternal Truth',
  footer: {
    description: 'Premium streetwear silhouettes merged with timeless scripture. Designed for the bold, built for everyday believers.',
    email: 'hello@vera.store',
    phone: '+250 780 000 000',
    socialX: 'https://x.com/vera',
    socialInsta: 'https://instagram.com/vera'
  }
};

const INITIAL_MANIFESTO = {
  heroTitle: 'Defying the Ordinary.',
  visionBody: "VERA was born to bridge the gap between architectural streetwear and unapologetic faith. We don't just print designs; we engineer luxury silhouettes that stand with heritage fashion houses.",
  pillars: [
    { id: '01', title: 'Foundation', text: 'Bridging the standard between luxury silhouettes and a bold message of faith.' },
    { id: '02', title: 'Quality', text: 'Bespoke heavyweight fabrics, custom dye washes, and structural engineering.' },
    { id: '03', title: 'The Mission', text: 'A movement to inspire unshakable confidence and equip believers.' }
  ]
};

const INITIAL_BANNERS = [
  { id: 1, title: 'Summer Drop 01', subtitle: 'Elevate your rotation.', imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1600&q=80', link: '/shop', placement: 'Shop Top', status: 'Active', ctr: '4.2%', clicks: '1,240', impressions: '29.5k' },
  { id: 2, title: 'Season Clearance', subtitle: 'Up to 40% off selected styles.', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80', link: '/shop', placement: 'Home Middle', status: 'Draft', ctr: '0.0%', clicks: '0', impressions: '0' },
];

const DEPLOYMENT_LOG = [
  { id: 'D-8822', user: 'Yves Dev', timestamp: '2026-04-01 14:20', nodes: '4 sections', environment: 'Production', delta: '+1 / -0' },
  { id: 'D-8819', user: 'Admin Hub', timestamp: '2026-03-31 09:12', nodes: '3 sections', environment: 'Staging', delta: '+0 / -1' },
  { id: 'D-8815', user: 'Yves Dev', timestamp: '2026-03-30 18:45', nodes: '4 sections', environment: 'Production', delta: 'Initial Push' },
];

export default function AdminCMSPage() {
  const [activeTab, setActiveTab] = useState('storefront');
  const [sections, setSections] = useLocalStorageState('vera_admin_cms_sections', INITIAL_SECTIONS);
  const [global, setGlobal] = useLocalStorageState('vera_admin_cms_global', INITIAL_GLOBAL);
  const [manifesto, setManifesto] = useLocalStorageState('vera_admin_cms_manifesto', INITIAL_MANIFESTO);
  const [banners, setBanners] = useLocalStorageState('vera_admin_cms_banners', INITIAL_BANNERS);
  
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployProgress, setDeployProgress] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [themeMode, setThemeMode] = useState('Dark (Glass)');

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const handlePublish = () => {
    setShowConfirm(false);
    setIsDeploying(true);
    setDeployProgress(0);
    
    addToast('Initiating global node synchronization...', 'notice');
    
    const interval = setInterval(() => {
        setDeployProgress(prev => {
            if (prev >= 100) {
                clearInterval(interval);
                setIsDeploying(false);
                addToast('Storefront configuration deployed to production live');
                return 100;
            }
            return prev + 2;
        });
    }, 40);
  };

  const toggleSection = (id) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'Active' ? 'Draft' : 'Active' } : s));
    addToast('Component visibility synchronised', 'notice');
  };

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      <ProConfirmModal 
        isOpen={showConfirm} 
        onClose={() => setShowConfirm(false)}
        title="Deploy Editorial Changes"
        message="This will sync all active sections to the live production storefront. This operation is forensic-logged and affects all global edge nodes."
        onConfirm={handlePublish}
        confirmText="Deploy Live"
      />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Editorial Control</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>High-fidelity storefront and campaign intelligence.</p>
        </div>
        
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {isDeploying && (
                <div style={{ width: 120, height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden', marginRight: 12 }}>
                    <div style={{ width: `${deployProgress}%`, height: '100%', background: tokens.accent, transition: 'all 0.1s linear' }} />
                </div>
            )}
            <button 
                onClick={() => setShowConfirm(true)}
                disabled={isDeploying}
                className="save-button-pro"
                style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '12px 24px', borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em' }}
            >
                {isDeploying ? 'Deploying...' : 'Publish Live'}
            </button>
        </div>
      </div>

      {/* TABS */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['storefront', 'campaigns', 'branding', 'theme', 'log'].map(tab => (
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
             {tab === 'storefront' ? 'Storefront Hub' : tab === 'campaigns' ? 'Campaign Banners' : tab === 'branding' ? 'Brand Identity' : tab === 'theme' ? 'Theme Forge' : 'Deployment Log'}
           </button>
         ))}
      </div>

      <GlassContainer>
        {activeTab === 'storefront' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <ProSectionHeader title="Active Storefront Nodes" subtitle="Architectural components of the live home page." />
                    <button className="save-button-pro" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', color: tokens.ink, fontSize: 9, padding: '8px 16px', borderRadius: 8 }}>+ Node Library</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {sections.map(sec => (
                        <div key={sec.id} className="node-card" style={{ display: 'flex', alignItems: 'center', gap: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 20, padding: '16px 24px', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tokens.muted2 }}>
                                {sec.type === 'Media Fullwidth' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>}
                                {sec.type === 'Product Grid' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>}
                                {sec.type === 'Text Block' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>}
                                {sec.type === 'Blog Feature' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>}
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{sec.name}</p>
                                <div style={{ display: 'flex', gap: 12 }}>
                                    <span style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{sec.type}</span>
                                    <span style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.05em' }}>• {sec.density} Density</span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 4px 0' }}>Mobile</p>
                                    <p style={{ fontSize: 10, fontWeight: 900, color: sec.mobile === 'Optimized' ? tokens.success : tokens.muted2, margin: 0 }}>{sec.mobile}</p>
                                </div>
                                <div onClick={() => toggleSection(sec.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                                    <StatusDot status={sec.status === 'Active' ? 'Online' : 'Offline'} />
                                    <span style={{ fontSize: 10, fontWeight: 900, color: sec.status === 'Active' ? tokens.success : tokens.muted2, textTransform: 'uppercase' }}>{sec.status}</span>
                                </div>
                                <button style={{ background: 'none', border: 'none', color: tokens.muted2, cursor: 'pointer', padding: 0 }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg></button>
                            </div>
                        </div>
                    ))}
                    <div style={{ height: 100, border: `2px dashed rgba(255,255,255,0.04)`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', color: tokens.muted2, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s' }} className="node-add">
                        Drop node node here to rebase architecture
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'campaigns' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <ProSectionHeader title="Marketing Banners" subtitle="High-visibility promotional campaigns." />
                    <button className="save-button-pro" style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '8px 16px', borderRadius: 8, fontSize: 9 }}>+ New Campaign</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                    {banners.map(banner => (
                        <div key={banner.id} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 24, transition: 'all 0.3s ease' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tokens.accent }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                                </div>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <span style={{ fontSize: 9, fontWeight: 900, color: banner.status === 'Active' ? tokens.success : tokens.muted2, background: banner.status === 'Active' ? `${tokens.success}12` : 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: 4, textTransform: 'uppercase' }}>{banner.status}</span>
                                </div>
                            </div>
                            <h3 style={{ fontSize: 16, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0', letterSpacing: '-0.02em' }}>{banner.title}</h3>
                            <p style={{ fontSize: 12, color: tokens.muted2, margin: '0 0 20px 0' }}>{banner.placement} • Targeted Retail</p>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, background: 'rgba(0,0,0,0.1)', padding: 12, borderRadius: 16, marginBottom: 20 }}>
                                <div>
                                    <p style={{ fontSize: 8, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 2px 0' }}>CTR</p>
                                    <p style={{ fontSize: 12, fontWeight: 900, color: tokens.accent, margin: 0 }}>{banner.ctr}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: 8, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 2px 0' }}>Clicks</p>
                                    <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0 }}>{banner.clicks}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: 8, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 2px 0' }}>Reach</p>
                                    <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0 }}>{banner.impressions}</p>
                                </div>
                            </div>
                            
                            <button style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: tokens.ink, padding: 12, borderRadius: 12, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}>Modify Campaign</button>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {activeTab === 'branding' && (
            <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)', gap: 40 }}>
                <div>
                    <ProSectionHeader title="Brand Voice" subtitle="Corporate manifesto and visionary foundation." />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <ProField label="Manifesto Headline" value={manifesto.heroTitle} onChange={v => setManifesto({...manifesto, heroTitle: v})} />
                        <ProField label="Visionary Narrative">
                            <textarea className="pro-input" rows={6} value={manifesto.visionBody} onChange={v => setManifesto({...manifesto, visionBody: v.target.value})} style={{ resize: 'none' }} />
                        </ProField>
                    </div>
                </div>
                <div>
                    <ProSectionHeader title="Corporate Pillars" subtitle="Foundational values of the VERA ecosystem." />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {manifesto.pillars.map(pillar => (
                            <div key={pillar.id} style={{ background: 'rgba(255,255,255,0.02)', padding: 20, borderRadius: 20, border: '1px solid rgba(255,255,255,0.04)' }}>
                                <div style={{ display: 'flex', gap: 16 }}>
                                    <span style={{ fontSize: 10, fontWeight: 900, color: tokens.accent, background: `${tokens.accent}12`, width: 24, height: 24, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{pillar.id}</span>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0' }}>{pillar.title}</p>
                                        <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{pillar.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'theme' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <ProSectionHeader title="Theme Forge" subtitle="Manage storefront visual identity and token systems." />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
                    <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 24 }}>
                        <h4 style={{ fontSize: 11, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 20px 0' }}>Global Identity</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <ProField label="Active Theme">
                                <select className="pro-input" value={themeMode} onChange={e => setThemeMode(e.target.value)}>
                                    <option>Dark (Glass)</option>
                                    <option>Light (Solid)</option>
                                    <option>Brutalist</option>
                                </select>
                            </ProField>
                            <ProField label="Primary Global Accent">
                                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                    <div style={{ width: 32, height: 32, borderRadius: 8, background: tokens.accent, border: '2px solid rgba(255,255,255,0.2)' }} />
                                    <input className="pro-input" value={tokens.accent} readOnly style={{ flex: 1 }} />
                                </div>
                            </ProField>
                        </div>
                    </div>
                    
                    <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 24 }}>
                        <h4 style={{ fontSize: 11, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 20px 0' }}>Geometry & Blur</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: 0 }}>Backdrop Blur</p>
                                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.ink, margin: 0 }}>40px</p>
                                </div>
                                <input type="range" min="0" max="60" defaultValue="40" style={{ width: '100%', accentColor: tokens.accent }} />
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: 0 }}>Border Radius</p>
                                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.ink, margin: 0 }}>24px</p>
                                </div>
                                <input type="range" min="0" max="40" defaultValue="24" style={{ width: '100%', accentColor: tokens.accent }} />
                            </div>
                        </div>
                    </div>
                    
                    <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 24 }}>
                        <h4 style={{ fontSize: 11, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 20px 0' }}>Typography Matrix</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <ProField label="Display Font">
                                <input className="pro-input" value="Outfit" readOnly />
                            </ProField>
                            <ProField label="Fallback Chain">
                                <input className="pro-input" value="Inter, Sans-Serif" readOnly />
                            </ProField>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'log' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                 <ProSectionHeader title="Deployment History" subtitle="Forensic log of global editorial synchronisations." />
                 <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Session ID</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Administrator</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Timestamp</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Scope</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Delta</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', textAlign: 'right' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {DEPLOYMENT_LOG.map(log => (
                            <tr key={log.id} style={{ borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
                                <td style={{ padding: '16px', fontSize: 13, fontWeight: 900, color: tokens.ink }}>{log.id}</td>
                                <td style={{ padding: '16px', fontSize: 13, color: tokens.ink }}>{log.user}</td>
                                <td style={{ padding: '16px', fontSize: 12, color: tokens.muted2 }}>{log.timestamp}</td>
                                <td style={{ padding: '16px', fontSize: 12, color: tokens.muted2 }}>{log.nodes}</td>
                                <td style={{ padding: '16px', fontSize: 12, color: tokens.accent, fontWeight: 900 }}>{log.delta}</td>
                                <td style={{ padding: '16px', textAlign: 'right' }}>
                                    <span style={{ fontSize: 9, fontWeight: 900, color: tokens.success, background: `${tokens.success}12`, padding: '4px 8px', borderRadius: 4 }}>SYNCED</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
            </div>
        )}
      </GlassContainer>

      <style>{`
        .node-card:hover { transform: translateX(8px); background: rgba(255,255,255,0.04) !important; border-color: rgba(255,255,255,0.1) !important; }
        .node-add:hover { border-color: rgba(255,255,255,0.1); background: rgba(255,255,255,0.01); color: ${tokens.ink}; }
        .pro-input { background: rgba(255,255,255,0.03) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: 12px !important; padding: 12px 16px !important; color: ${tokens.ink} !important; font-family: ${font} !important; font-size: 13px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; }
      `}</style>
    </div>
  );
}
