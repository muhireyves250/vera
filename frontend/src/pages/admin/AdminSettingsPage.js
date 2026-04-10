import React, { useState, useEffect, useRef } from 'react';
import { tokens, font } from '../../tokens';
import { useLocalStorageState } from '../../hooks/useLocalStorageState';
import { 
  ProModal, 
  ProConfirmModal, 
  ProField, 
  Toggle, 
  StatusDot, 
  ToastContainer, 
  GlassContainer, 
  ProStyles,
  ProSectionHeader
} from '../../components/admin/ProComponents';

const MOCK_STAFF = [
  { id: '1', name: 'Yves Developer', role: 'Super Admin', email: 'yves@vera.store', status: 'Online', lastActive: 'Just now', permissions: { products: true, refunds: true, staff: true } },
  { id: '2', name: 'Sarah Connor', role: 'Manager', email: 'sarah@vera.store', status: 'Away', lastActive: '12m ago', permissions: { products: true, refunds: true, staff: false } },
  { id: '3', name: 'John Doe', role: 'Support', email: 'john@vera.store', status: 'Offline', lastActive: '2h ago', permissions: { products: false, refunds: false, staff: false } }
];

const MOCK_ZONES = [
  { id: '1', name: 'Domestic (Rwanda)', desc: 'Standard local rates apply to all districts.', ground: '5.00', express: '15.00', active: true }
];

const MOCK_TAXES = [
  { id: '1', name: 'Default VAT (Rwanda)', desc: 'Applicable to all standard goods.', rate: '18.00', active: true }
];

const MOCK_NOTIFICATIONS = {
  'New Order Placed': { email: true, sms: true, push: true },
  'Inventory Warning': { email: true, sms: true, push: true },
  'Policy Fraud Alert': { email: false, sms: true, push: true },
  'System Maintenance': { email: true, sms: true, push: true }
};

export default function AdminSettingsPage() {
  const [staff, setStaff] = useLocalStorageState('vera_admin_staff', MOCK_STAFF);
  const [generalSettings, setGeneralSettings] = useLocalStorageState('vera_admin_general', {
    storeName: 'VERA',
    contactEmail: 'support@vera.store',
    legalName: 'VERA CLOTHING LTD',
    taxId: 'RW-290045-A'
  });
  const [shippingZones, setShippingZones] = useLocalStorageState('vera_admin_shipping', MOCK_ZONES);
  const [taxRegions, setTaxRegions] = useLocalStorageState('vera_admin_taxes', MOCK_TAXES);
  const [localization, setLocalization] = useLocalStorageState('vera_admin_localization', { currency: 'USD', language: 'en' });
  const [notifications, setNotifications] = useLocalStorageState('vera_admin_notifications', MOCK_NOTIFICATIONS);
  const [brandAssets, setBrandAssets] = useLocalStorageState('vera_admin_brand', { logo: null, favicon: null });

  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [toasts, setToasts] = useState([]);

  // MODAL STATES
  const [modalType, setModalType] = useState(null); // 'staff', 'zone', 'tax', 'asset'
  const [modalData, setModalData] = useState({});
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null });
  const fileInputRef = useRef(null);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast('System settings synchronised successfully', 'success');
    }, 800);
  };

  const toggleStaffPermission = (id, perm) => {
     setStaff(prev => prev.map(s => s.id === id ? { ...s, permissions: { ...s.permissions, [perm]: !s.permissions[perm] } } : s));
     addToast(`Permission updated for identity ID: ${id}`, 'success');
  };

  const deleteStaff = (id) => {
    setConfirmModal({
        isOpen: true,
        title: 'Revoke Identity',
        message: 'Are you sure you want to terminate this access profile? This action will immediately revoke all system permissions for this user.',
        onConfirm: () => {
            setStaff(prev => prev.filter(s => s.id !== id));
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
            addToast('Identity access revoked', 'error');
        }
    });
  };

  const openAddStaff = () => {
    setModalData({ name: '', email: '', role: 'Manager' });
    setModalType('staff');
  };

  const confirmAddStaff = () => {
    if (!modalData.name || !modalData.email) {
        addToast('Please complete all identification fields', 'error');
        return;
    }
    const newStaff = {
        id: Date.now().toString(),
        name: modalData.name,
        email: modalData.email,
        role: modalData.role,
        status: 'Online',
        lastActive: 'Just now',
        permissions: { products: true, refunds: false, staff: false }
    };
    setStaff(prev => [...prev, newStaff]);
    setModalType(null);
    addToast('New enterprise identity approved', 'success');
  };

  const openAddZone = () => {
    setModalData({ name: '', desc: 'New regional boundary configuration.' });
    setModalType('zone');
  };

  const confirmAddZone = () => {
    if (!modalData.name) {
        addToast('Zone name is required for boundary logic', 'error');
        return;
    }
    const newZone = {
        id: Date.now().toString(),
        name: modalData.name,
        desc: modalData.desc,
        ground: '10.00',
        express: '25.00',
        active: true
    };
    setShippingZones(prev => [...prev, newZone]);
    setModalType(null);
    addToast('Shipping boundary approved', 'success');
  };

  const deleteZone = (id) => {
    setConfirmModal({
        isOpen: true,
        title: 'Delete Boundary',
        message: 'Removing this shipping zone will revert all applicable regions to default logistics rates. This cannot be undone.',
        onConfirm: () => {
            setShippingZones(prev => prev.filter(z => z.id !== id));
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
            addToast('Shipping boundary removed', 'error');
        }
    });
  };

  const toggleZone = (id) => {
    const zone = shippingZones.find(z => z.id === id);
    setShippingZones(prev => prev.map(z => z.id === id ? { ...z, active: !z.active } : z));
    addToast(`Shipping zone ${zone.active ? 'deactivated' : 'activated'}`, 'success');
  };

  const openAddTaxRegion = () => {
    setModalData({ name: '', rate: '15.00' });
    setModalType('tax');
  };

  const confirmAddTaxRegion = () => {
    if (!modalData.name) {
        addToast('Region identification required', 'error');
        return;
    }
    const newRegion = {
        id: Date.now().toString(),
        name: modalData.name,
        desc: 'Regional fiscal override.',
        rate: modalData.rate,
        active: true
    };
    setTaxRegions(prev => [...prev, newRegion]);
    setModalType(null);
    addToast('Fiscal boundary approved', 'success');
  };

  const toggleTaxRegion = (id) => {
    const region = taxRegions.find(r => r.id === id);
    setTaxRegions(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
    addToast(`Fiscal region ${region.active ? 'deactivated' : 'activated'}`, 'success');
  };

  const updateNotification = (event, channel) => {
    setNotifications(prev => ({
        ...prev,
        [event]: {
            ...prev[event],
            [channel]: !prev[event][channel]
        }
    }));
    addToast(`Notification matrix updated for ${event}`, 'success');
  };

  const openSimulateUpload = (type) => {
    setModalData({ type, url: '' });
    setModalType('asset');
  };

  const confirmSimulateUpload = () => {
    if (!modalData.url) {
        addToast('Source asset or URL required', 'error');
        return;
    }
    setBrandAssets(prev => ({ ...prev, [modalData.type]: modalData.url }));
    setModalType(null);
    addToast(`${modalData.type.charAt(0).toUpperCase() + modalData.type.slice(1)} approved and updated`, 'success');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        addToast('File too large. Max 5MB quota.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setModalData(prev => ({ ...prev, url: event.target.result }));
        addToast('Asset staged for synchronisation', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      {/* MODALS */}
      <ProConfirmModal 
        isOpen={confirmModal.isOpen} 
        onClose={() => {
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
            addToast('Action declined by administrator', 'notice');
        }}
        title={confirmModal.title}
        message={confirmModal.message}
        onConfirm={confirmModal.onConfirm}
      />

      <ProModal 
        isOpen={modalType === 'staff'} 
        onClose={() => setModalType(null)} 
        title="Create Identity" 
        subtitle="Provision a new enterprise access profile."
        onConfirm={confirmAddStaff}
        confirmText="Confirm Creation"
      >
        <ProField label="Full Name" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}>
            <input type="text" className="pro-input has-icon" value={modalData.name} onChange={e => setModalData({...modalData, name: e.target.value})} placeholder="e.g. Elena Vance" />
        </ProField>
        <ProField label="Corporate Email" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}>
            <input type="email" className="pro-input has-icon" value={modalData.email} onChange={e => setModalData({...modalData, email: e.target.value})} placeholder="elena@vera.enterprise" />
        </ProField>
        <ProField label="Assigned Role">
            <select className="pro-select" value={modalData.role} onChange={e => setModalData({...modalData, role: e.target.value})}>
                <option value="Manager">Manager</option>
                <option value="Support">Support</option>
                <option value="Analyst">Analyst</option>
            </select>
        </ProField>
      </ProModal>

      <ProModal 
        isOpen={modalType === 'zone'} 
        onClose={() => setModalType(null)} 
        title="Provision Boundary" 
        subtitle="Define a new regional logistics perimeter."
        onConfirm={confirmAddZone}
        confirmText="Add Boundary"
      >
        <ProField label="Zone Label" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>}>
            <input type="text" className="pro-input has-icon" value={modalData.name} onChange={e => setModalData({...modalData, name: e.target.value})} placeholder="e.g. East African Hub" />
        </ProField>
        <ProField label="Description">
            <textarea className="pro-input" style={{ minHeight: 80, resize: 'none' }} value={modalData.desc} onChange={e => setModalData({...modalData, desc: e.target.value})} />
        </ProField>
      </ProModal>

      <ProModal 
        isOpen={modalType === 'tax'} 
        onClose={() => setModalType(null)} 
        title="Fiscal Boundary" 
        subtitle="Configure regional tax override parameters."
        onConfirm={confirmAddTaxRegion}
        confirmText="Confirm Policy"
      >
        <ProField label="Jurisdiction" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}>
            <input type="text" className="pro-input has-icon" value={modalData.name} onChange={e => setModalData({...modalData, name: e.target.value})} placeholder="e.g. EAC Regional VAT" />
        </ProField>
        <ProField label="Override Rate (%)" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 8l-8 8"/><path d="M8 8l8 8"/><line x1="20" y1="4" x2="4" y2="20" /></svg>}>
            <input type="text" className="pro-input has-icon" value={modalData.rate} onChange={e => setModalData({...modalData, rate: e.target.value})} />
        </ProField>
      </ProModal>

      <ProModal 
        isOpen={modalType === 'asset'} 
        onClose={() => setModalType(null)} 
        title={`Update ${modalData.type}`} 
        subtitle="Upload a high-fidelity brand asset or provide a source URL."
        onConfirm={confirmSimulateUpload}
        confirmText="Sync Asset"
      >
        <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
            accept="image/*"
            onChange={handleFileChange} 
        />
        <div 
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = tokens.accent; }}
          onDragLeave={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              const file = e.dataTransfer.files[0];
              if (file) handleFileChange({ target: { files: [file] } });
          }}
          style={{ 
            background: 'rgba(255,255,255,0.02)', 
            border: '2px dashed rgba(255,255,255,0.1)', 
            borderRadius: 16, 
            padding: '32px 24px', 
            textAlign: 'center', 
            marginBottom: 24,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            position: 'relative',
            overflow: 'hidden'
          }} className="upload-zone-pro">
            {modalData.url && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>
                    <img src={modalData.url} alt="Preview" style={{ maxWidth: '80%', maxHeight: '80%', borderRadius: 8, objectFit: 'contain' }} />
                    <div style={{ position: 'absolute', top: 12, right: 12, background: tokens.accent, color: tokens.accentText, padding: '4px 8px', borderRadius: 4, fontSize: 9, fontWeight: 900 }}>STAGED</div>
                </div>
            )}
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0' }}>Drop files to upload</p>
            <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>Max file size: 5MB</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
            <span style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Or provide URL</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
        </div>

        <ProField label="Source URL" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"/><line x1="8" y1="12" x2="16" y2="12"/></svg>}>
            <input type="text" className="pro-input has-icon" value={modalData.url} onChange={e => setModalData({...modalData, url: e.target.value})} placeholder="https://cdn.vera.store/..." />
        </ProField>
      </ProModal>

      {/* TOAST CONTAINER */}
      <ToastContainer toasts={toasts} />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Settings</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>System variables and enterprise configuration.</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="save-button-pro"
            style={{ 
              background: isSaving ? tokens.surface3 : tokens.accent, 
              color: tokens.accentText, border: 'none', padding: '10px 24px', 
              borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: isSaving ? 'not-allowed' : 'pointer', 
              fontFamily: font, textTransform: 'uppercase', letterSpacing: '0.05em',
              transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 8
            }}
          >
            {isSaving ? 'Syncing...' : 'Save Configuration'}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['general', 'staff', 'shipping', 'taxes', 'localization', 'notifications'].map(tab => (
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

      <GlassContainer>

        {activeTab === 'general' && (
           <div className="fade-in" style={{ maxWidth: 800 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
                <div>
                  <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>Store Context</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <ProField label="Primary Store Name" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>}>
                        <input 
                          type="text" 
                          className="pro-input has-icon"
                          value={generalSettings.storeName} 
                          onChange={e => setGeneralSettings({ ...generalSettings, storeName: e.target.value })}
                        />
                    </ProField>
                    <ProField label="Official Contact Email" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}>
                        <input 
                          type="text" 
                          className="pro-input has-icon"
                          value={generalSettings.contactEmail} 
                          onChange={e => setGeneralSettings({ ...generalSettings, contactEmail: e.target.value })}
                        />
                    </ProField>
                  </div>
                </div>

                <div>
                  <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>Official Entity</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <ProField label="Legal Business Name" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>}>
                        <input 
                          type="text" 
                          className="pro-input has-icon"
                          value={generalSettings.legalName} 
                          onChange={e => setGeneralSettings({ ...generalSettings, legalName: e.target.value })}
                        />
                    </ProField>
                    <ProField label="Tax Identification (TIN)" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>}>
                        <input 
                          type="text" 
                          className="pro-input has-icon"
                          value={generalSettings.taxId} 
                          onChange={e => setGeneralSettings({ ...generalSettings, taxId: e.target.value })}
                        />
                    </ProField>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>Brand Assets</h2>
                <div style={{ display: 'flex', gap: 24 }}>
                  <div onClick={() => openSimulateUpload('logo')} style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: 16, padding: 32, textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.03)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {brandAssets.logo ? <img src={brandAssets.logo} alt="logo" style={{ width: '100%', height: '100%', borderRadius: 8, objectFit: 'cover' }} /> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.muted2} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>}
                    </div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: tokens.ink, margin: '0 0 4px 0' }}>Store Logo</p>
                    <p style={{ fontSize: 9, color: tokens.muted2, margin: 0 }}>SVG or PNG, Max 2MB</p>
                  </div>
                  <div onClick={() => openSimulateUpload('favicon')} style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: 16, padding: 32, textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.03)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {brandAssets.favicon ? <img src={brandAssets.favicon} alt="favicon" style={{ width: '100%', height: '100%', borderRadius: 8, objectFit: 'cover' }} /> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.muted2} strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>}
                    </div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: tokens.ink, margin: '0 0 4px 0' }}>Favicon</p>
                    <p style={{ fontSize: 9, color: tokens.muted2, margin: 0 }}>32x32px, .ico or .png</p>
                  </div>
                </div>
              </div>
           </div>
        )}

        {activeTab === 'staff' && (
           <div className="fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                 <div>
                    <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Access Control</h2>
                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>RBAC roles and active session monitoring.</p>
                 </div>
                 <button onClick={openAddStaff} style={{ background: 'rgba(255,255,255,0.05)', color: tokens.ink, border: `1px solid rgba(255,255,255,0.1)`, padding: '10px 20px', borderRadius: 12, fontSize: 10, fontWeight: 900, cursor: 'pointer' }}>Create Identity</button>
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                 {staff.map(member => (
                    <div key={member.id} className="staff-row" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 16, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 32 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, width: 240 }}>
                            <div style={{ position: 'relative' }}>
                                <div style={{ width: 44, height: 44, borderRadius: 14, background: tokens.surface3, border: `1px solid rgba(255,255,255,0.08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: tokens.ink }}>
                                    {member.name.substring(0,2).toUpperCase()}
                                </div>
                                <div style={{ position: 'absolute', bottom: -2, right: -2, background: tokens.bg, padding: 3, borderRadius: '50%' }}>
                                    <StatusDot status={member.status} />
                                </div>
                            </div>
                            <div>
                                <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{member.name}</p>
                                <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{member.email}</p>
                            </div>
                        </div>

                        <div style={{ width: 100 }}>
                            <span style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, background: `${tokens.accent}12`, border: `1px solid ${tokens.accent}24`, padding: '4px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{member.role}</span>
                        </div>

                        <div style={{ width: 140 }}>
                            <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 4px 0' }}>Activity</p>
                            <p style={{ fontSize: 12, color: tokens.ink, fontWeight: 700, margin: 0 }}>{member.lastActive}</p>
                        </div>

                        <div style={{ flex: 1, display: 'flex', gap: 24 }}>
                            <Toggle active={member.permissions.products} onToggle={() => toggleStaffPermission(member.id, 'products')} label="Products" />
                            <Toggle active={member.permissions.refunds} onToggle={() => toggleStaffPermission(member.id, 'refunds')} label="Finance" />
                            <Toggle active={member.permissions.staff} onToggle={() => toggleStaffPermission(member.id, 'staff')} label="System" />
                        </div>

                        <button onClick={() => deleteStaff(member.id)} style={{ background: 'none', border: 'none', color: tokens.muted2, padding: 8, cursor: 'pointer', borderRadius: 8 }} className="item-action">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {activeTab === 'shipping' && (
           <div className="fade-in" style={{ maxWidth: 800 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                 <div>
                    <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Dispatch Logistics</h2>
                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>Regional pricing and fulfillment zones.</p>
                 </div>
                 <button onClick={openAddZone} style={{ background: tokens.surface3, color: tokens.ink, border: `1px solid rgba(255,255,255,0.1)`, padding: '10px 20px', borderRadius: 12, fontSize: 10, fontWeight: 900, cursor: 'pointer' }}>Add Boundary</button>
              </div>

              <div style={{ display: 'grid', gap: 16 }}>
                 {shippingZones.map(zone => (
                    <div key={zone.id} style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 20, padding: 24 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                              <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                              </div>
                              <div>
                                 <p style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0' }}>{zone.name}</p>
                                 <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{zone.desc}</p>
                              </div>
                           </div>
                           <div style={{ display: 'flex', gap: 12 }}>
                               <button onClick={() => deleteZone(zone.id)} style={{ background: 'none', border: 'none', color: tokens.muted2, cursor: 'pointer', padding: 4 }} className="item-action">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                               </button>
                               <Toggle active={zone.active} onToggle={() => toggleZone(zone.id)} />
                           </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 20 }}>
                           <div>
                              <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 8 }}>Ground (Standard)</p>
                              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                  <span style={{ fontSize: 18, fontWeight: 900, color: tokens.ink }}>$</span>
                                  <input 
                                    type="text" 
                                    className="pro-input-inline"
                                    value={zone.ground} 
                                    onChange={e => setShippingZones(prev => prev.map(z => z.id === zone.id ? { ...z, ground: e.target.value } : z))}
                                  />
                                  <span style={{ fontSize: 10, color: tokens.muted2, fontWeight: 500 }}>USD</span>
                              </div>
                           </div>
                           <div>
                              <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 8 }}>Express (Locked)</p>
                              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                  <span style={{ fontSize: 18, fontWeight: 900, color: tokens.ink }}>$</span>
                                  <input 
                                    type="text" 
                                    className="pro-input-inline"
                                    value={zone.express} 
                                    onChange={e => setShippingZones(prev => prev.map(z => z.id === zone.id ? { ...z, express: e.target.value } : z))}
                                  />
                                  <span style={{ fontSize: 10, color: tokens.muted2, fontWeight: 500 }}>USD</span>
                              </div>
                           </div>
                        </div>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {activeTab === 'taxes' && (
           <div className="fade-in" style={{ maxWidth: 800 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                 <div>
                    <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Fiscal Compliance</h2>
                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>VAT/GST rates and regional tax overrides.</p>
                 </div>
                 <button onClick={openAddTaxRegion} style={{ background: 'rgba(255,255,255,0.05)', color: tokens.ink, border: `1px solid rgba(255,255,255,0.1)`, padding: '10px 20px', borderRadius: 12, fontSize: 10, fontWeight: 900, cursor: 'pointer' }}>Add Boundary</button>
              </div>

              <div style={{ display: 'grid', gap: 16 }}>
                 {taxRegions.map(region => (
                    <div key={region.id} style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 20, padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.success} strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M16 8l-8 8"/><path d="M8 8l8 8"/></svg>
                            </div>
                            <div>
                                <p style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{region.name}</p>
                                <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{region.desc}</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Current Rate</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <input 
                                        type="text" 
                                        className="pro-input-inline"
                                        style={{ width: 60, textAlign: 'right' }}
                                        value={region.rate} 
                                        onChange={e => setTaxRegions(prev => prev.map(r => r.id === region.id ? { ...r, rate: e.target.value } : r))}
                                    />
                                    <span style={{ fontSize: 18, fontWeight: 900, color: tokens.ink }}>%</span>
                                </div>
                            </div>
                            <Toggle active={region.active} onToggle={() => toggleTaxRegion(region.id)} />
                        </div>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {activeTab === 'localization' && (
           <div className="fade-in" style={{ maxWidth: 800 }}>
              <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 32 }}>Regional Presets</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 20, padding: 24 }}>
                    <label style={{ display: 'block', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Reporting Currency</label>
                    <select 
                        className="pro-select"
                        value={localization.currency}
                        onChange={e => setLocalization({ ...localization, currency: e.target.value })}
                    >
                        <option value="USD">USD - United States Dollar ($)</option>
                        <option value="RWF">RWF - Rwandan Franc (FRw)</option>
                        <option value="EUR">EUR - Euro (€)</option>
                    </select>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 20, padding: 24 }}>
                    <label style={{ display: 'block', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Interface Language</label>
                    <select 
                        className="pro-select"
                        value={localization.language}
                        onChange={e => setLocalization({ ...localization, language: e.target.value })}
                    >
                        <option value="en">English (Global)</option>
                        <option value="fr">French (Regional)</option>
                        <option value="rw">Kinyarwanda (Local)</option>
                    </select>
                </div>
              </div>
           </div>
        )}

        {activeTab === 'notifications' && (
           <div className="fade-in" style={{ maxWidth: 900 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                 <div>
                    <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>Alert Matrix</h2>
                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>Channel preferences for system events.</p>
                 </div>
              </div>

              <div style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: 24, overflow: 'hidden' }}>
                 <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ textAlign: 'left', padding: '20px 32px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Trigger Event</th>
                            <th style={{ padding: '20px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email</th>
                            <th style={{ padding: '20px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>SMS</th>
                            <th style={{ padding: '20px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Push</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(notifications).map((event, i) => (
                            <tr key={event} style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}>
                                <td style={{ padding: '20px 32px' }}>
                                    <p style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, margin: '0 0 4px 0' }}>{event}</p>
                                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{
                                        event === 'New Order Placed' ? 'Notify when a customer completes a purchase' :
                                        event === 'Inventory Warning' ? 'Alert when product stock is below threshold' :
                                        event === 'Policy Fraud Alert' ? 'Flag suspicious transaction patterns' :
                                        'Critical infrastructure updates and downtime'
                                    }</p>
                                </td>
                                <td style={{ textAlign: 'center', padding: '20px' }}>
                                    <Toggle active={notifications[event].email} onToggle={() => updateNotification(event, 'email')} />
                                </td>
                                <td style={{ textAlign: 'center', padding: '20px' }}>
                                    <Toggle active={notifications[event].sms} onToggle={() => updateNotification(event, 'sms')} />
                                </td>
                                <td style={{ textAlign: 'center', padding: '20px' }}>
                                    <Toggle active={notifications[event].push} onToggle={() => updateNotification(event, 'push')} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
              </div>
           </div>
        )}

      </GlassContainer>
    </div>
  );
}
