import React, { useState, useRef } from 'react';
import { tokens, font } from '../tokens';
import { GlassContainer, ToastContainer } from '../components/admin/ProComponents';

const StatCard = ({ label, value, sub, isMobile }) => (
  <div style={{ 
    flex: 1, padding: isMobile ? '12px' : '10px 16px', borderRadius: 14, 
    background: 'rgba(255,255,255,0.02)', border: `1px solid ${tokens.border}`,
    textAlign: 'left'
  }}>
    <p style={{ fontSize: 8, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>{label}</p>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
      <h3 style={{ fontSize: isMobile ? 18 : 16, fontWeight: 900, color: tokens.ink }}>{value}</h3>
      <p style={{ fontSize: 9, color: tokens.accent, fontWeight: 700 }}>{sub}</p>
    </div>
  </div>
);

export default function ProfilePage({ user, onUpdateProfile, orders, isMobile, onNavigate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ 
    name: user?.name || '', 
    email: user?.email || '',
    phone: user?.phone || '',
    avatar: user?.avatar || null
  });
  
  const [toasts, setToasts] = useState([]);
  
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };
  
  const fileInputRef = useRef(null);
  const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'V';
  const processingOrder = orders.find(o => o.status === 'Processing');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditData({ ...editData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdateProfile(editData);
    setIsEditing(false);
    addToast('Profile updated successfully', 'success');
  };

  const handleCancel = () => {
    setEditData({ 
      name: user?.name || '', 
      email: user?.email || '',
      phone: user?.phone || '',
      avatar: user?.avatar || null
    });
    setIsEditing(false);
    addToast('Edits cancelled', 'notice');
  };

  return (
    <GlassContainer>
      <ToastContainer toasts={toasts} />
      {processingOrder && (
        <div 
          onClick={() => onNavigate('orders')}
          style={{ 
            background: tokens.accent, color: tokens.accentText, padding: '10px 16px', borderRadius: 12, 
            marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            cursor: 'pointer', animation: 'pulse 2s infinite'
          }}
        >
           <style>{`@keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.8; } 100% { opacity: 1; } }`}</style>
           <p style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Action Required: Piece #{processingOrder.id} is being prepared.</p>
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
      )}

      <div style={{ 
        background: 'rgba(255,255,255,0.01)', borderRadius: 24, border: `1px solid ${tokens.border}`, 
        padding: isMobile ? '24px 16px' : '24px 32px', boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
          <div 
            style={{ position: 'relative', width: 80, height: 80, flexShrink: 0 }}
            onMouseEnter={e => { if(isEditing) e.currentTarget.children[1].style.opacity = 1 }}
            onMouseLeave={e => { if(isEditing) e.currentTarget.children[1].style.opacity = 0 }}
          >
            <div style={{ 
              width: '100%', height: '100%', 
              borderRadius: '50%', background: editData.avatar ? 'none' : tokens.logoGradient, border: `2px solid ${tokens.surface3}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: editData.avatar ? 'none' : `0 0 20px ${tokens.accentSubtle}`,
              overflow: 'hidden'
            }}>
              {editData.avatar ? (
                <img src={editData.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ fontSize: 32, fontWeight: 900, color: tokens.accentText }}>{initials}</span>
              )}
            </div>
            
            {isEditing && (
              <>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{ 
                    position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', opacity: 0, transition: 'opacity 0.2s ease',
                    border: `1px solid ${tokens.accent}`
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tokens.bg} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                />
              </>
            )}
          </div>

          <div style={{ flex: 1, minWidth: 200 }}>
            {isEditing ? (
              <input 
                value={editData.name}
                onChange={e => setEditData({ ...editData, name: e.target.value })}
                placeholder="Name"
                style={{ 
                  width: '100%', background: 'rgba(255,255,255,0.03)', border: `1px solid ${tokens.accent}`, 
                  borderRadius: 10, padding: '10px 14px', color: tokens.ink, fontSize: 18, fontWeight: 800, 
                  outline: 'none', fontFamily: font, textTransform: 'uppercase'
                }}
              />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>{user?.name || 'Vera Member'}</h2>
                <span style={{ 
                  fontSize: 7, fontWeight: 900, background: tokens.accent, color: tokens.accentText, 
                  padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '0.1em' 
                }}>PRO</span>
              </div>
            )}
            <p style={{ color: tokens.muted, fontSize: 11, fontWeight: 500 }}>Vera Member since 2026</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 10, marginBottom: 24 }}>
           <StatCard label="Pieces" value={orders.length} sub="+2" isMobile={isMobile} />
           <StatCard label="Value" value={`$${(orders.length * 95).toFixed(0)}`} sub="Verified" isMobile={isMobile} />
           <StatCard label="Tier" value="Gold" sub="4.2k pts" isMobile={isMobile} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 20 }}>
           <div>
              <label style={{ fontSize: 8, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4, display: 'block' }}>Email</label>
              {isEditing ? (
                <input 
                  value={editData.email}
                  onChange={e => setEditData({ ...editData, email: e.target.value })}
                  style={{ 
                    width: '100%', background: 'rgba(255,255,255,0.03)', border: `1px solid ${tokens.border}`, 
                    borderRadius: 10, padding: '8px 12px', color: tokens.ink, fontSize: 13, fontWeight: 600, 
                    outline: 'none', fontFamily: font
                  }}
                />
              ) : (
                <p style={{ fontSize: 13, fontWeight: 600, color: tokens.ink }}>{user?.email || 'user@vera.com'}</p>
              )}
           </div>

           <div>
              <label style={{ fontSize: 8, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4, display: 'block' }}>Phone</label>
              {isEditing ? (
                <input 
                  value={editData.phone}
                  onChange={e => setEditData({ ...editData, phone: e.target.value })}
                  style={{ 
                    width: '100%', background: 'rgba(255,255,255,0.03)', border: `1px solid ${tokens.border}`, 
                    borderRadius: 10, padding: '8px 12px', color: tokens.ink, fontSize: 13, fontWeight: 600, 
                    outline: 'none', fontFamily: font
                  }}
                />
              ) : (
                <p style={{ fontSize: 13, fontWeight: 600, color: tokens.ink }}>{user?.phone || '+0 000 000 000'}</p>
              )}
           </div>

           <div style={{ textAlign: isMobile ? 'left' : 'right', alignSelf: 'end' }}>
              {isEditing ? (
                <div style={{ display: 'flex', gap: 8, justifyContent: isMobile ? 'flex-start' : 'flex-end' }}>
                   <button 
                     onClick={handleCancel}
                     style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.muted, fontSize: 9, fontWeight: 800, padding: '8px 16px', borderRadius: 10, cursor: 'pointer', textTransform: 'uppercase' }}
                   >Cancel</button>
                   <button 
                     onClick={handleSave}
                     style={{ background: tokens.ink, border: 'none', color: tokens.bg, fontSize: 9, fontWeight: 800, padding: '8px 16px', borderRadius: 10, cursor: 'pointer', textTransform: 'uppercase' }}
                   >Save</button>
                </div>
              ) : (
                <button 
                  onClick={() => setIsEditing(true)}
                  style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.ink, fontSize: 9, fontWeight: 800, padding: '6px 16px', borderRadius: 8, cursor: 'pointer', textTransform: 'uppercase' }}
                >
                  Edit Profile
                </button>
              )}
           </div>
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />

        <div style={{ marginBottom: 20 }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 6 }}>
              <p style={{ fontSize: 9, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase' }}>Diamond Tier Progress</p>
              <p style={{ fontSize: 9, fontWeight: 900, color: tokens.accent }}>84%</p>
           </div>
           <div style={{ height: 4, background: 'rgba(255,255,255,0.03)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '84%', background: tokens.logoGradient, borderRadius: 2 }} />
           </div>
        </div>
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </GlassContainer>
  );
}
