import React, { useState } from 'react';
import { tokens } from '../tokens';
import { GlassContainer, ToastContainer, ProModal, ProConfirmModal, ProField } from '../components/admin/ProComponents';

const PaymentCard = ({ card, isMobile, onDelete }) => (
  <div style={{ 
    background: 'rgba(255, 255, 255, 0.02)', 
    borderRadius: 16, 
    border: `1px solid ${tokens.border}`,
    padding: 16,
    marginBottom: 10,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'all 0.1s'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
       <div style={{ 
         width: 48, height: 32, borderRadius: 6, background: tokens.surface3, 
         display: 'flex', alignItems: 'center', justifyContent: 'center',
         border: `1px solid ${tokens.borderStrong}`
       }}>
          <span style={{ fontSize: 10, fontWeight: 900, color: tokens.inkSecondary }}>{card.type.toUpperCase()}</span>
       </div>
       <div>
          <h4 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase' }}>•••• •••• •••• {card.last4}</h4>
          <p style={{ fontSize: 11, color: tokens.muted, fontWeight: 500 }}>Expires {card.expiry}</p>
       </div>
    </div>

    <div style={{ display: 'flex', gap: 6 }}>
       <button onClick={() => onDelete(card.id)} style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.muted, padding: '6px 8px', borderRadius: 8, cursor: 'pointer' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
       </button>
    </div>
  </div>
);

const AddPaymentModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ type: 'visa', last4: '', expiry: '' });

  return (
    <ProModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Secure Wallet" 
      subtitle="Add a new encrypted payment method."
      onConfirm={() => { onSave(formData); onClose(); }}
      confirmText="Add Method"
    >
        <ProField label="Network">
           <select 
             className="pro-select"
             value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
           >
              <option value="visa">Visa</option>
              <option value="mastercard">Mastercard</option>
              <option value="amex">American Express</option>
           </select>
        </ProField>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <ProField label="Last 4 Digits">
             <input type="text" className="pro-input" placeholder="4242" maxLength={4} value={formData.last4} onChange={e => setFormData({...formData, last4: e.target.value})} />
          </ProField>
          <ProField label="Expiry (MM/YY)">
             <input type="text" className="pro-input" placeholder="12/28" maxLength={5} value={formData.expiry} onChange={e => setFormData({...formData, expiry: e.target.value})} />
          </ProField>
        </div>
    </ProModal>
  );
};

export default function PaymentsPage({ payments, onAdd, onDelete, isMobile, onNavigate }) {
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
    addToast('Payment method added safely', 'success');
  };

  const confirmDelete = () => {
    onDelete(confirmModal.id);
    setConfirmModal({ isOpen: false, id: null });
    addToast('Method safely removed', 'notice');
  };

  return (
    <GlassContainer>
      <ToastContainer toasts={toasts} />
      <AddPaymentModal isOpen={showAddForm} onClose={() => setShowAddForm(false)} onSave={handleAdd} />
      <ProConfirmModal 
        isOpen={confirmModal.isOpen} 
        onClose={() => setConfirmModal({ isOpen: false, id: null })} 
        title="Remove Method" 
        message="Are you sure you want to remove this payment method? This action cannot be undone." 
        onConfirm={confirmDelete} 
      />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexShrink: 0 }}>
         <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.02em' }}>Saved Wallet</h2>
            <p style={{ color: tokens.muted2, fontSize: 12, margin: 0 }}>Secure payment methods and collection funding.</p>
         </div>
         <button 
           onClick={() => setShowAddForm(true)}
           style={{ background: tokens.accent, color: tokens.accentText, border: 'none', padding: '10px 20px', borderRadius: 10, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer' }}
         >Add Method</button>
      </div>

      <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {payments.length === 0 ? (
             <div style={{ padding: 64, textAlign: 'center', background: 'rgba(255,255,255,0.01)', borderRadius: 20, border: `1px dashed rgba(255,255,255,0.06)` }}>
                <p style={{ fontSize: 13, color: tokens.muted, fontWeight: 600, margin: 0 }}>No secure methods saved — add your first card.</p>
             </div>
          ) : (
            payments.map(card => (
              <PaymentCard key={card.id} card={card} isMobile={isMobile} onDelete={() => setConfirmModal({ isOpen: true, id: card.id })} />
            ))
          )}
        </div>

        <div style={{ marginTop: 24, padding: 24, borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: `1px solid ${tokens.border}`, display: 'flex', alignItems: 'center', gap: 16 }}>
           <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(196,168,90,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
           </div>
           <div>
              <h4 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', marginBottom: 2 }}>Bank-Grade Protection</h4>
              <p style={{ fontSize: 11, color: tokens.muted2, fontWeight: 600, margin: 0 }}>VERA implements advanced encryption standards to secure your collector identity and wallet data.</p>
           </div>
        </div>
      </div>
    </GlassContainer>
  );
}
