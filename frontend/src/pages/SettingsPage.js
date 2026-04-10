import React, { useState } from 'react';
import { tokens } from '../tokens';
import { GlassContainer, ToastContainer, ProConfirmModal, Toggle, ProModal, ProField } from '../components/admin/ProComponents';

const SettingRow = ({ label, description, isMobile, children }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: isMobile ? 'column' : 'row', 
    justifyContent: 'space-between', 
    alignItems: isMobile ? 'flex-start' : 'center', 
    gap: 16, 
    padding: '16px 0', 
    borderBottom: `1px solid ${tokens.border}` 
  }}>
    <div style={{ flex: 1 }}>
       <h4 style={{ fontSize: 15, fontWeight: 800, color: tokens.ink, marginBottom: 4 }}>{label}</h4>
       <p style={{ fontSize: 13, color: tokens.muted, fontWeight: 500 }}>{description}</p>
    </div>
    <div style={{ flexShrink: 0 }}>
       {children}
    </div>
  </div>
);

const UpdatePasswordModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ current: '', new: '', confirm: '' });

  return (
    <ProModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Update Password" 
      subtitle="Secure your account with a new password."
      onConfirm={() => { 
        if(formData.new && formData.new !== formData.confirm) {
          alert('Passwords do not match');
          return;
        }
        onSave(); 
        onClose(); 
        setFormData({ current: '', new: '', confirm: '' });
      }}
      confirmText="Update Credentials"
    >
        <ProField label="Current Password">
           <input type="password" style={{fontFamily: 'inherit'}} className="pro-input" value={formData.current} onChange={e => setFormData({...formData, current: e.target.value})} placeholder="••••••••" />
        </ProField>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <ProField label="New Password">
             <input type="password" style={{fontFamily: 'inherit'}} className="pro-input" value={formData.new} onChange={e => setFormData({...formData, new: e.target.value})} placeholder="••••••••" />
          </ProField>
          <ProField label="Confirm New">
             <input type="password" style={{fontFamily: 'inherit'}} className="pro-input" value={formData.confirm} onChange={e => setFormData({...formData, confirm: e.target.value})} placeholder="••••••••" />
          </ProField>
        </div>
    </ProModal>
  );
};

export default function SettingsPage({ clientSettings, setClientSettings, isMobile, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState('preferences');
  const [confirmModal, setConfirmModal] = useState({ isOpen: false });
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const updateSetting = (key) => {
    setClientSettings(prev => ({ ...prev, [key]: !prev[key] }));
    addToast(`${key} setting updated`, 'success');
  };

  return (
    <GlassContainer>
      <ToastContainer toasts={toasts} />
      <UpdatePasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} onSave={() => addToast('Security credentials safely updated', 'success')} />
      <ProConfirmModal 
        isOpen={confirmModal.isOpen} 
        onClose={() => setConfirmModal({ isOpen: false })} 
        title="Deactivate Profile" 
        message="CAUTION: This will permanently remove your collection data. Proceed?" 
        onConfirm={() => {
          setConfirmModal({ isOpen: false });
          onLogout();
        }} 
      />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
         <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.02em' }}>Settings</h2>
            <p style={{ color: tokens.muted2, fontSize: 12, margin: 0 }}>Collector preferences and account security.</p>
         </div>
      </div>

      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['preferences', 'security'].map(tab => (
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

      <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto' }}>
         <div style={{ 
           background: 'rgba(255,255,255,0.01)', borderRadius: 24, border: `1px solid ${tokens.border}`, 
           padding: isMobile ? '24px 16px' : '32px', boxSizing: 'border-box', marginBottom: 24
         }}>
            {activeTab === 'preferences' && (
              <div className="fade-in">
                 <h3 style={{ fontSize: 9, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, borderBottom: `1px solid rgba(220, 180, 120, 0.2)`, paddingBottom: 4 }}>Preferences</h3>
                 
                 <SettingRow label="Tracking Alerts" description="Real-time push for collection deliveries." isMobile={isMobile}>
                    <Toggle active={clientSettings?.notifications} onToggle={() => updateSetting('notifications')} />
                 </SettingRow>

                 <SettingRow label="Core Drops" description="Early access to limited drops." isMobile={isMobile}>
                    <Toggle active={clientSettings?.marketing} onToggle={() => updateSetting('marketing')} />
                 </SettingRow>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="fade-in">
                 <h3 style={{ fontSize: 9, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, borderBottom: `1px solid rgba(220, 180, 120, 0.2)`, paddingBottom: 4 }}>Security</h3>

                 <SettingRow label="2FA Protection" description="Secure your collector account." isMobile={isMobile}>
                    <Toggle active={clientSettings?.twoFactor} onToggle={() => updateSetting('twoFactor')} />
                 </SettingRow>

                 <SettingRow label="Password" description="Update your security credentials." isMobile={isMobile}>
                    <button 
                      onClick={() => setShowPasswordModal(true)}
                      style={{ 
                       padding: '8px 20px', borderRadius: 10, border: `1px solid ${tokens.border}`, 
                       background: 'none', color: tokens.ink, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', cursor: 'pointer'
                    }}>Update</button>
                 </SettingRow>

                 <div style={{ marginTop: 32 }}>
                   <button 
                     onClick={() => setConfirmModal({ isOpen: true })}
                     style={{ 
                      width: '100%', padding: '12px', borderRadius: 12, border: 'none', 
                      background: 'rgba(248, 113, 113, 0.05)', color: '#f87171', fontSize: 11, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s'
                   }}
                   onMouseEnter={e => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.1)'}
                   onMouseLeave={e => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.05)'}
                   >
                      Deactivate Profile
                   </button>
                 </div>
              </div>
            )}
         </div>
      </div>
    </GlassContainer>
  );
}


