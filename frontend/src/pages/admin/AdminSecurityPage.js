import React, { useState, useRef } from 'react';
import { tokens, font } from '../../tokens';
import { useLocalStorageState } from '../../hooks/useLocalStorageState';

const ProModal = ({ isOpen, onClose, title, subtitle, children, onConfirm, confirmText = 'Confirm Action' }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(40px)' }} />
      <div className="fade-in-up" style={{ 
        position: 'relative', width: '100%', maxWidth: 480, background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', 
        border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 32, boxShadow: '0 40px 100px rgba(0,0,0,0.5)', backdropFilter: 'blur(40px)'
      }}>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '-0.02em', margin: '0 0 4px 0' }}>{title}</h2>
          <p style={{ fontSize: 11, color: tokens.muted2, margin: 0, fontWeight: 500 }}>{subtitle}</p>
        </div>
        
        <div style={{ marginBottom: 32 }}>{children}</div>
        
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', color: tokens.ink, border: '1px solid rgba(255,255,255,0.1)', padding: '14px', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, background: tokens.accent, color: tokens.accentText, border: 'none', padding: '14px', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
};

const ProConfirmModal = ({ isOpen, onClose, title, message, onConfirm, confirmText = 'Confirm Deletion' }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(60px)' }} />
      <div className="confirm-in" style={{ 
        position: 'relative', width: '100%', maxWidth: 400, background: 'linear-gradient(135deg, rgba(255,50,50,0.1) 0%, rgba(20,0,0,0.8) 100%)', 
        border: '1px solid rgba(255,50,50,0.2)', borderRadius: 24, padding: 32, boxShadow: '0 40px 100px rgba(0,0,0,0.8)', backdropFilter: 'blur(40px)'
      }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,50,50,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff4444" strokeWidth="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '-0.02em', margin: '0 0 8px 0' }}>{title}</h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', margin: 0, fontWeight: 500, lineHeight: 1.5 }}>{message}</p>
        </div>
        
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', padding: '14px', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, background: '#ff4444', color: '#fff', border: 'none', padding: '14px', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 8px 20px rgba(255,68,68,0.3)' }}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
};

const Toggle = ({ active, onToggle, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={onToggle}>
    <div style={{ 
      width: 36, height: 20, borderRadius: 10, 
      background: active ? tokens.success : 'rgba(255,255,255,0.05)', 
      position: 'relative', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      border: `1px solid ${active ? 'transparent' : 'rgba(255,255,255,0.08)'}` 
    }}>
      <div style={{ 
        width: 14, height: 14, borderRadius: '50%', background: '#fff', 
        position: 'absolute', top: 2, left: active ? 18 : 3, 
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
      }} />
    </div>
    {label && <span style={{ fontSize: 12, fontWeight: 700, color: active ? tokens.ink : tokens.muted2, transition: 'color 0.2s' }}>{label}</span>}
  </div>
);

const MOCK_LOGS = [
  { id: 1, user: 'Yves Developer', action: 'Login Successful', ip: '197.243.12.98', device: 'MacBook Pro 16"', time: '2 mins ago' },
  { id: 2, user: 'Sarah Connor', action: 'Updated Stock: Vera Core Tee', ip: '197.243.15.22', device: 'iPhone 15 Pro', time: '15 mins ago' },
  { id: 3, user: 'John Doe', action: 'Issued Refund #VR-290045', ip: '41.216.55.10', device: 'Windows Desktop', time: '1 hour ago' },
  { id: 4, user: 'Yves Developer', action: 'Changed Permissions: Sarah Connor', ip: '197.243.12.98', device: 'MacBook Pro 16"', time: '3 hours ago' },
];

export default function AdminSecurityPage() {
  const [twoFactor, setTwoFactor] = useLocalStorageState('vera_admin_2fa', true);
  const [toasts, setToasts] = useState([]);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null });
  const [selectedAudit, setSelectedAudit] = useState(null);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const handleRevokeTokens = () => {
    setConfirmModal({
        isOpen: true,
        title: 'Global Revocation',
        message: 'This will high-invalidate all active JWT tokens across all nodes. Every administrator, including yourself, will be immediately disconnected. Proceed with caution.',
        onConfirm: () => {
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
            addToast('All security tokens invalidated', 'error');
            setTimeout(() => window.location.reload(), 1000);
        }
    });
  };

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 40 }}>
      {/* MODALS */}
      <ProConfirmModal 
        isOpen={confirmModal.isOpen} 
        onClose={() => {
            setConfirmModal(prev => ({ ...prev, isOpen: false }));
            addToast('Revocation declined (Security Safe)', 'notice');
        }}
        title={confirmModal.title}
        message={confirmModal.message}
        onConfirm={confirmModal.onConfirm}
        confirmText="Invalidate All"
      />

      <ProModal 
        isOpen={!!selectedAudit} 
        onClose={() => setSelectedAudit(null)} 
        title="Audit Inspection" 
        subtitle="Deep forensic analysis of system activity."
        confirmText="Export Forensic Log"
        onConfirm={() => { addToast('Audit forensic exported', 'success'); setSelectedAudit(null); }}
      >
        {selectedAudit && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 8 }}>Authentication Chain</p>
                    <p style={{ fontSize: 11, color: tokens.ink, margin: '0 0 4px 0', fontFamily: 'monospace' }}>PROVIDER: VERA_AUTHV2</p>
                    <p style={{ fontSize: 11, color: tokens.ink, margin: '0 0 4px 0', fontFamily: 'monospace' }}>IP_ORIGIN: {selectedAudit.ip}</p>
                    <p style={{ fontSize: 11, color: tokens.ink, margin: 0, fontFamily: 'monospace' }}>DEVICE: {selectedAudit.device}</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Timestamp</p>
                        <p style={{ fontSize: 13, fontWeight: 800, color: tokens.ink }}>{selectedAudit.time}</p>
                    </div>
                    <div>
                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Risk Level</p>
                        <p style={{ fontSize: 13, fontWeight: 800, color: tokens.success }}>VERIFIED (LOW)</p>
                    </div>
                </div>
            </div>
        )}
      </ProModal>

      {/* TOASTS */}
      <div style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {toasts.map(toast => (
          <div key={toast.id} className="pro-toast" style={{ 
            background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)',
            border: `1px solid ${toast.type === 'success' ? tokens.success : toast.type === 'error' ? '#ff4444' : 'rgba(255,255,255,0.1)'}`,
            padding: '12px 20px', borderRadius: 12, minWidth: 260,
            display: 'flex', alignItems: 'center', gap: 12,
            boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
            animation: 'toastIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: toast.type === 'success' ? tokens.success : toast.type === 'error' ? '#ff4444' : tokens.accent }} />
            <span style={{ color: tokens.ink, fontSize: 12, fontWeight: 800 }}>{toast.message}</span>
          </div>
        ))}
      </div>
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Security Base</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>System integrity monitoring and JWT session management.</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <span style={{ fontSize: 9, fontWeight: 900, color: tokens.success, background: 'rgba(52,211,153,0.08)', border: `1px solid ${tokens.success}24`, padding: '6px 14px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: tokens.success, display: 'inline-block', boxShadow: `0 0 8px ${tokens.success}` }} />
            System Live (Secure)
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        {/* JWT & 2FA STATUS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, flexShrink: 0 }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>Core Authentication</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>Session Lifetime</p>
                  <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>Hard JWT expiration limit</p>
                </div>
                <span style={{ fontSize: 12, color: tokens.ink, fontWeight: 800 }}>24.00h</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>Active Nodes</p>
                  <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>Global distributed sessions</p>
                </div>
                <span style={{ fontSize: 12, color: tokens.ink, fontWeight: 800 }}>12 Active</span>
              </div>
              <button 
                onClick={handleRevokeTokens}
                className="action-chip"
                style={{ 
                    background: 'rgba(255,50,50,0.05)', color: '#ff4444', border: `1px solid rgba(255,50,50,0.1)`, 
                    padding: '12px 16px', borderRadius: 12, fontSize: 10, fontWeight: 900, cursor: 'pointer', 
                    textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 12 
                }}
              >
                Invalidate Global Sessions
              </button>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tokens.success} strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>Identity Verification</h3>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
               <div>
                 <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>Multi-Factor Base</p>
                 <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>Enforce OTP for all system nodes</p>
               </div>
               <Toggle active={twoFactor} onToggle={() => { setTwoFactor(!twoFactor); addToast(`2FA Policy ${!twoFactor ? 'Active' : 'Disabled'}`, 'notice'); }} />
            </div>
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.04)' }}>
                <p style={{ fontSize: 10, color: tokens.muted2, margin: 0, fontWeight: 500, lineHeight: 1.5 }}>Authorized verification methods include Google Authenticator (TOTP) and redundant SMS fallbacks.</p>
            </div>
          </div>
        </div>

        {/* ACTIVITY LOGS */}
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%)', 
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          borderRadius: 24, border: `1px solid rgba(255,255,255,0.08)`, 
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.15em', margin: 0 }}>System Audit Trail</h2>
            <button 
                onClick={() => addToast('Forensic trail exported (CSV)', 'success')} 
                style={{ background: 'none', border: 'none', color: tokens.accent, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', letterSpacing: '0.1em' }}
            >
                Export Forensic Trail
            </button>
          </div>

          <div className="no-scrollbar" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ position: 'sticky', top: 0, background: 'rgba(12,12,14,0.95)', backdropFilter: 'blur(10px)', zIndex: 2 }}>
                <tr>
                  <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Target User</th>
                  <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Action Performing</th>
                  <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>IP / Device</th>
                  <th style={{ padding: '16px 24px', fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_LOGS.map((log) => (
                  <tr key={log.id} onClick={() => setSelectedAudit(log)} className="audit-row" style={{ borderBottom: `1px solid rgba(255,255,255,0.04)`, transition: 'all 0.2s ease' }}>
                    <td style={{ padding: '16px 32px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 10, background: tokens.surface3, border: `1px solid rgba(255,255,255,0.08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 900, color: tokens.ink }}>
                            {log.user.substring(0,2).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: 900, color: tokens.ink, fontSize: 12 }}>{log.user}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ fontSize: 12, color: tokens.ink, fontWeight: 500 }}>{log.action}</span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <p style={{ fontSize: 11, color: tokens.ink, margin: '0 0 2px 0', fontFamily: 'monospace', fontWeight: 700 }}>{log.ip}</p>
                      <p style={{ fontSize: 9, color: tokens.muted2, margin: 0, fontWeight: 500 }}>{log.device}</p>
                    </td>
                    <td style={{ padding: '16px 32px', textAlign: 'right' }}>
                      <span style={{ fontSize: 10, color: tokens.muted2, fontWeight: 900, textTransform: 'uppercase' }}>{log.time}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes toastIn { from { opacity: 0; transform: translateY(20px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes confirmIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        
        .fade-in-up { animation: fadeInUp 0.5s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
        .fade-in { animation: fadeIn 0.3s ease forwards; }
        .confirm-in { animation: confirmIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .audit-row { cursor: pointer; }
        .audit-row:hover { background: rgba(255,255,255,0.03) !important; }
        .action-chip { transition: all 0.2s ease; }
        .action-chip:hover { filter: brightness(1.2); transform: translateY(-1px); }
      `}</style>
    </div>
  );
}
