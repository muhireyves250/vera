import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { tokens, font } from '../../tokens';

const navItems = [
  { name: 'Dashboard', path: '/admin', icon: <><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></> },
  { name: 'Orders', path: '/admin/orders', badge: '12', icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></> },
  { name: 'Products', path: '/admin/products', icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></> },
  { name: 'Inventory', path: '/admin/inventory', icon: <><path d="M21 8V21H3V8" /><path d="M1 3H23V8H1V3Z" /><path d="M10 12H14" /></> },
  { name: 'Customers', path: '/admin/customers', icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></> },
];

const operationsItems = [
  { name: 'Reports', path: '/admin/reports', icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></> },
  { name: 'CMS', path: '/admin/cms', icon: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></> },
  { name: 'Marketing', path: '/admin/marketing', icon: <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></> },
  { name: 'Reviews', path: '/admin/reviews', icon: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></> },
];

const systemItems = [
  { name: 'Support', path: '/admin/support', badge: '4', icon: <><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></> },
  { name: 'Security', path: '/admin/security', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></> },
  { name: 'Payments', path: '/admin/payments', icon: <><rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></> },
  { name: 'Settings', path: '/admin/settings', icon: <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z" /><circle cx="12" cy="12" r="3" /></> },
];

const SectionLabel = ({ title }) => (
  <p style={{ 
    fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', 
    letterSpacing: '0.15em', margin: '24px 0 10px 18px', opacity: 0.6 
  }}>
    {title}
  </p>
);

const SidebarContent = ({ location, onNavigate, setSidebarOpen, onLogout }) => {
  const renderNavItems = (items) => items.map(item => {
    const isActive = location.pathname === item.path || (item.path !== '/admin' && item.path !== '/' && location.pathname.startsWith(item.path));
    return (
      <button
        key={item.name}
        className={`sidebar-item ${isActive ? 'active' : ''}`}
        onClick={() => {
          if (item.path === '/') {
            onNavigate('home');
          } else if (item.path.startsWith('/admin')) {
            onNavigate(item.path.substring(1)); // strip leading slash
          } else {
            onNavigate(item.path.substring(1));
          }
          if (setSidebarOpen) setSidebarOpen(false);
        }}
        style={{
          background: 'transparent',
          color: tokens.muted2,
          border: 'none',
          borderLeft: '3px solid transparent',
          borderRadius: '0 10px 10px 0', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12,
          fontSize: 13, fontWeight: 700, fontFamily: font, cursor: 'pointer', textAlign: 'left',
          position: 'relative'
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {item.icon}
        </svg>
        <span style={{ flex: 1 }}>{item.name}</span>
        {item.badge && (
          <span style={{ 
            fontSize: 9, fontWeight: 900, background: tokens.accent, color: tokens.accentText, 
            padding: '2px 6px', borderRadius: 6, minWidth: 14, textAlign: 'center',
            boxShadow: `0 0 10px ${tokens.accentSubtle}`
          }}>
            {item.badge}
          </span>
        )}
      </button>
    );
  });

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: '1fr auto', padding: '0 0 24px', boxSizing: 'border-box' }}>
      
      {/* Scrollable Nav Area */}
      <div className="no-scrollbar" style={{ overflowY: 'auto', padding: '24px 0 16px' }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <SectionLabel title="Management" />
          {renderNavItems(navItems)}

          <SectionLabel title="Operations" />
          {renderNavItems(operationsItems)}

          <SectionLabel title="System" />
          {renderNavItems(systemItems)}
        </nav>
      </div>

      {/* Fixed Bottom Action Area */}
      <div style={{ borderTop: `1px solid rgba(255,255,255,0.06)`, paddingTop: 20, paddingBottom: 8, paddingLeft: 16, paddingRight: 16, background: 'transparent' }}>
        <div style={{ 
          background: 'rgba(0,0,0,0.3)', borderRadius: 16, padding: '12px 14px', 
          border: `1px solid rgba(255,255,255,0.04)`, display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.02)', position: 'relative'
        }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: tokens.logoGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 900, color: tokens.accentText, boxShadow: `0 0 10px ${tokens.accentSubtle}` }}>AS</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, margin: '0 0 1px 0', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Admin Staff</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: tokens.success, boxShadow: '0 0 8px rgba(52, 211, 153, 0.4)' }} />
              <p style={{ fontSize: 9, color: tokens.muted2, fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Live</p>
            </div>
          </div>
        </div>

        <button
          onClick={onLogout}
          style={{
            marginTop: 12, width: '100%', padding: '12px', borderRadius: 12,
            background: 'rgba(248, 113, 113, 0.05)', color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontSize: 10, fontWeight: 900, fontFamily: font, cursor: 'pointer', 
            textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
          className="logout-button-pro"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          Terminate Session
        </button>
      </div>
    </div>
  );
};

export default function AdminLayout({ onLogout, isMobile, onNavigate, searchQuery }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .sidebar-item { transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .sidebar-item:hover { transform: translateX(6px); background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, transparent 100%) !important; color: #fff !important; }
        .sidebar-item.active { background: linear-gradient(90deg, rgba(220,180,120,0.1) 0%, transparent 100%) !important; border-left: 3px solid #DCB478 !important; color: #DCB478 !important; }
        
        .sidebar-item svg { transition: stroke 0.3s ease; }
        
        .logout-button-pro:hover { 
          background: rgba(248, 113, 113, 0.1) !important; 
          border-color: rgba(248, 113, 113, 0.3) !important; 
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(248, 113, 113, 0.1);
        }
        .logout-button-pro:active { transform: translateY(0); }

        @media (max-height: 850px) {
          .pro-scaler {
            transform: scale(0.92);
            transform-origin: top left;
            width: 108.7% !important;
            height: 108.7% !important;
          }
        }
        @media (max-height: 720px) {
          .pro-scaler {
            transform: scale(0.85);
            transform-origin: top left;
            width: 117.6% !important;
            height: 117.6% !important;
          }
        }
      `}</style>
      <div style={{ 
        background: tokens.bg, 
        height: isMobile ? 'calc(100dvh - 65px)' : 'calc(100dvh - 90px)', 
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        padding: isMobile ? 0 : '24px',
        boxSizing: 'border-box'
      }}>
      <div style={{ 
        display: 'flex', maxWidth: 1200, margin: '0 auto', width: '100%', flex: 1, minHeight: 0, color: tokens.ink, fontFamily: font,
        border: isMobile ? 'none' : `1px solid rgba(255,255,255,0.08)`,
        borderRadius: isMobile ? 0 : 32,
        boxShadow: isMobile ? 'none' : '0 40px 100px -20px rgba(0,0,0,0.8)',
        background: isMobile ? 'transparent' : 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)',
        backdropFilter: isMobile ? 'none' : 'blur(40px)',
        overflow: 'hidden', position: 'relative'
      }}>

        {/* Desktop Sidebar */}
        {!isMobile && (
          <div 
            className="no-scrollbar"
            style={{ 
              width: 280, flexShrink: 0, height: '100%', position: 'sticky', top: 0,
              background: 'linear-gradient(180deg, rgba(18,18,20,0.5) 0%, rgba(9,9,11,0.9) 100%)',
              borderRight: `1px solid rgba(255,255,255,0.06)`,
              boxShadow: '10px 0 30px -10px rgba(0,0,0,0.5)', zIndex: 10
            }}
          >
            <SidebarContent location={location} onNavigate={onNavigate} onLogout={onLogout} />
          </div>
        )}


        {/* Mobile Sidebar Overlay */}
        {isMobile && sidebarOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 110, display: 'flex' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }} onClick={() => setSidebarOpen(false)} />
            <div style={{ position: 'relative', width: 280, background: tokens.surface2, height: '100%', borderRight: `1px solid ${tokens.border}` }}>
              <SidebarContent location={location} onNavigate={onNavigate} setSidebarOpen={setSidebarOpen} onLogout={onLogout} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', minHeight: 0, boxSizing: 'border-box', position: 'relative' }}>
          
          {/* Header Spacer (since notifications moved to global Navbar) */}
          <div style={{ height: 24, flexShrink: 0 }} />

          <div className="pro-scaler" style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, width: '100%', boxSizing: 'border-box' }}>
             <Outlet context={{ searchQuery }} />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
