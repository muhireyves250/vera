import React from 'react';
import { tokens, font } from '../../tokens';

/**
 * Common styles and animations for the Admin Pro dashboard.
 * Include this at the top of any "Pro" page to ensure consistent UI behavior.
 */
export const ProStyles = () => (
  <style>{`
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes toastIn { from { opacity: 0; transform: translateY(20px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes confirmIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
    
    .fade-in-up { animation: fadeInUp 0.5s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
    .fade-in { animation: fadeIn 0.3s ease forwards; }
    .confirm-in { animation: confirmIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    
    .pro-input {
        width: 100%;
        box-sizing: border-box;
        background: rgba(255,255,255,0.02);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 12px;
        padding: 14px 16px;
        color: ${tokens.ink};
        font-family: ${font};
        font-size: 14px;
        outline: none;
        transition: all 0.2s ease;
    }
    .pro-input:focus {
        background: rgba(255,255,255,0.04);
        border-color: ${tokens.accent}88;
        box-shadow: 0 0 0 4px ${tokens.accent}22;
    }
    .pro-input.has-icon {
        padding-left: 44px;
    }

    .pro-input-inline {
        background: none;
        box-sizing: border-box;
        border: 1px solid transparent;
        color: ${tokens.ink};
        font-size: 18px;
        font-weight: 900;
        width: 60px;
        outline: none;
        padding: 2px 4px;
        border-radius: 6px;
        transition: all 0.2s ease;
    }
    .pro-input-inline:focus {
        background: rgba(255,255,255,0.05);
        border-color: ${tokens.accent}44;
    }

    .pro-select {
        width: 100%;
        box-sizing: border-box;
        background: rgba(0,0,0,0.2);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 12px;
        padding: 14px 16px;
        color: ${tokens.ink};
        font-family: ${font};
        font-size: 14px;
        outline: none;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    .pro-select:focus {
        border-color: ${tokens.accent}88;
        box-shadow: 0 0 0 4px ${tokens.accent}22;
    }

    .save-button-pro:hover:not(:disabled) { 
        transform: translateY(-2px); 
        box-shadow: 0 8px 24px -4px ${tokens.accent}66;
        filter: brightness(1.1);
    }
    .save-button-pro:active:not(:disabled) { transform: translateY(0); }
    
    .item-action { transition: all 0.2s ease; border: none; background: none; cursor: pointer; color: ${tokens.muted2}; padding: 8px; border-radius: 8px; }
    .item-action:hover { background: rgba(255,255,255,0.05) !important; color: #ff4444 !important; }

    .upload-zone-pro:hover {
        background: rgba(255,255,255,0.04) !important;
        border-color: ${tokens.accent}44 !important;
        transform: scale(1.02);
    }

    /* Custom Scrollbar for Pro Containers */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}</style>
);

/**
 * Standard glassmorphic container for Pro pages.
 */
export const GlassContainer = ({ children, style, className = "no-scrollbar" }) => (
  <div style={{ 
    background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%)', 
    backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)',
    boxShadow: '0 40px 100px -20px rgba(0,0,0,0.4)',
    borderRadius: 24, border: `1px solid rgba(255,255,255,0.08)`, 
    display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0,
    padding: 32, overflowY: 'auto',
    ...style
  }} className={className}>
    {children}
  </div>
);

/**
 * High-fidelity modal for enterprise actions.
 */
export const ProModal = ({ isOpen, onClose, title, subtitle, children, onConfirm, confirmText = 'Confirm Action', maxWidth = 480 }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(40px)' }} />
      <div className="fade-in-up" style={{ 
        position: 'relative', width: '100%', maxWidth, background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', 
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

/**
 * Destructive action modal.
 */
export const ProConfirmModal = ({ isOpen, onClose, title, message, onConfirm, confirmText = 'Confirm Deletion' }) => {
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

/**
 * Standardized input field with labels and optional icons.
 */
export const ProField = ({ label, icon, children, error }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: 'block', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>{label}</label>
    <div style={{ position: 'relative' }}>
      {icon && (
        <div style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
          {icon}
        </div>
      )}
      {children}
    </div>
    {error && <p style={{ fontSize: 9, color: '#ff4444', marginTop: 4, fontWeight: 700, textTransform: 'uppercase' }}>{error}</p>}
  </div>
);

/**
 * Animated toggle switch.
 */
export const Toggle = ({ active, onToggle, label }) => (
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

/**
 * Activity status indicator.
 */
export const StatusDot = ({ status }) => {
    let color = tokens.muted2;
    if (status === 'Online') color = tokens.success;
    if (status === 'Away') color = tokens.accent;
    return <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, boxShadow: status === 'Online' ? `0 0 8px ${color}66` : 'none' }} />;
};

/**
 * Toast notification container and logic.
 */
export const ToastContainer = ({ toasts }) => (
    <div style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {toasts.map(toast => (
        <div key={toast.id} className="pro-toast" style={{ 
          background: 'rgba(0,0,0,0.8)', 
          backdropFilter: 'blur(20px)',
          border: `1px solid ${toast.type === 'success' ? tokens.success : toast.type === 'error' ? '#ff4444' : 'rgba(255,255,255,0.1)'}`,
          padding: '12px 20px', borderRadius: 12, minWidth: 260,
          display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
          animation: 'toastIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          <div style={{ 
              width: 8, height: 8, borderRadius: '50%', 
              background: toast.type === 'success' ? tokens.success : toast.type === 'error' ? '#ff4444' : tokens.accent 
          }} />
          <span style={{ color: tokens.ink, fontSize: 12, fontWeight: 800 }}>{toast.message}</span>
        </div>
      ))}
    </div>
);

/**
 * Reusable Section Header for Pro layouts.
 */
export const ProSectionHeader = ({ title, subtitle, action }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
    <div>
      <h2 style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{subtitle}</p>}
    </div>
    {action && action}
  </div>
);
