import React, { useState } from 'react';
import { tokens } from '../tokens';
import { GlassContainer, ToastContainer, ProModal, ProConfirmModal, ProField } from '../components/admin/ProComponents';

const AddressCard = ({ address, isMobile, onDelete, onSetPrimary }) => (
  <div style={{ 
    background: 'rgba(255, 255, 255, 0.02)', 
    borderRadius: 16, 
    border: `1px solid ${tokens.border}`,
    padding: isMobile ? '16px' : '12px 24px',
    marginBottom: 8,
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    alignItems: isMobile ? 'flex-start' : 'center',
    gap: isMobile ? 12 : 24,
    transition: 'all 0.1s'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: isMobile ? 'auto' : 140, flexShrink: 0 }}>
       <h4 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', margin: 0 }}>{address.label}</h4>
       {address.isDefault && <span style={{ fontSize: 8, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', background: tokens.accentSubtle, padding: '2px 6px', borderRadius: 4 }}>Primary</span>}
    </div>

    <div style={{ flex: 1, display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? 4 : 16, overflow: 'hidden' }}>
       <p style={{ fontSize: 13, color: tokens.ink, fontWeight: 700, margin: 0, whiteSpace: 'nowrap' }}>{address.name}</p>
       {!isMobile && <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.1)' }} />}
       <p style={{ fontSize: 13, color: tokens.muted2, fontWeight: 600, margin: 0, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
          {address.street}, {address.city}, {address.state} {address.country}
       </p>
    </div>

    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginLeft: isMobile ? 0 : 'auto', width: isMobile ? '100%' : 'auto', justifyContent: isMobile ? 'space-between' : 'flex-end', borderTop: isMobile ? `1px solid ${tokens.border}` : 'none', paddingTop: isMobile ? 12 : 0 }}>
       {!address.isDefault && (
         <button 
           onClick={() => onSetPrimary(address.id)} 
           style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.accent, padding: '6px 12px', borderRadius: 8, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}
         >Set Primary</button>
       )}
       <button 
         onClick={() => onDelete(address.id)} 
         style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.muted, padding: '8px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
       >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
       </button>
    </div>
  </div>
);

const AddAddressModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ label: '', name: '', street: '', city: '', state: '', zip: '', country: 'USA' });

  return (
    <ProModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Add Shipping Address" 
      subtitle="Configure a new delivery location."
      onConfirm={() => { onSave(formData); onClose(); }}
      confirmText="Add Address"
    >
        <ProField label="Label (e.g. Home, Studio)">
           <input type="text" className="pro-input" value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} placeholder="e.g. Studio" />
        </ProField>
        <ProField label="Full Name">
           <input type="text" className="pro-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. John Doe" />
        </ProField>
        <ProField label="Street Address">
           <input type="text" className="pro-input" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} placeholder="123 Verse St" />
        </ProField>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <ProField label="City">
             <input type="text" className="pro-input" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} placeholder="Kigali" />
          </ProField>
          <ProField label="State / ZIP">
             <div style={{ display: 'flex', gap: 8 }}>
                <input type="text" className="pro-input" style={{ width: 60, textAlign: 'center' }} placeholder="ST" maxLength={2} value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
                <input type="text" className="pro-input" placeholder="00000" value={formData.zip} onChange={e => setFormData({...formData, zip: e.target.value})} />
             </div>
          </ProField>
        </div>
    </ProModal>
  );
};

export default function AddressesPage({ addresses, onAdd, onDelete, onSetPrimary, isMobile, onNavigate }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null });
  const [toasts, setToasts] = useState([]);
  
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAdd = (data) => {
    onAdd(data);
    addToast('Address added successfully', 'success');
  };

  const handleSetPrimary = (id) => {
    onSetPrimary(id);
    addToast('Primary address updated', 'success');
  };

  const confirmDelete = () => {
    onDelete(confirmModal.id);
    setConfirmModal({ isOpen: false, id: null });
    addToast('Address removed', 'notice');
  };

  return (
    <GlassContainer>
      <ToastContainer toasts={toasts} />
      <AddAddressModal isOpen={showAddForm} onClose={() => setShowAddForm(false)} onSave={handleAdd} />
      <ProConfirmModal 
        isOpen={confirmModal.isOpen} 
        onClose={() => setConfirmModal({ isOpen: false, id: null })} 
        title="Remove Address" 
        message="Are you sure you want to remove this shipping address from your account?" 
        onConfirm={confirmDelete} 
      />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexShrink: 0 }}>
         <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.02em' }}>Shipping Book</h2>
            <p style={{ color: tokens.muted2, fontSize: 12, margin: 0 }}>Collection delivery points and primary address.</p>
         </div>
         <button 
           onClick={() => setShowAddForm(true)}
           style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '10px 20px', borderRadius: 10, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer' }}
         >Add New</button>
      </div>

      <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {addresses.length === 0 ? (
             <div style={{ padding: 64, textAlign: 'center', background: 'rgba(255,255,255,0.01)', borderRadius: 20, border: `1px dashed rgba(255,255,255,0.06)` }}>
                <p style={{ fontSize: 13, color: tokens.muted, fontWeight: 600, margin: 0 }}>Empty collection points — add your first address.</p>
             </div>
          ) : (
            addresses.map(addr => (
              <AddressCard key={addr.id} address={addr} isMobile={isMobile} onDelete={() => setConfirmModal({ isOpen: true, id: addr.id })} onSetPrimary={handleSetPrimary} />
            ))
          )}
        </div>

        <div style={{ marginTop: 24, padding: 16, background: 'rgba(255,255,255,0.02)', borderRadius: 12, border: `1px dashed ${tokens.border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
           <div style={{ width: 10, height: 10, borderRadius: '50%', background: tokens.accent }} />
           <p style={{ fontSize: 11, color: tokens.muted2, fontWeight: 600, margin: 0 }}>Default shipping address is used for 1-click checkout.</p>
        </div>
      </div>
    </GlassContainer>
  );
}
