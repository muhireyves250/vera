import React from 'react';
import { useLocation } from 'react-router-dom';
import { tokens, font } from '../tokens';

const SectionLabel = ({ title }) => (
  <p style={{ 
    fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', 
    letterSpacing: '0.15em', margin: '24px 0 10px 18px', opacity: 0.6 
  }}>
    {title}
  </p>
);

const UserIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const OrdersIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
  </svg>
);

const SettingsIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const HeartIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const MapPinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
  </svg>
);

const CreditCardIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const HelpIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LogoutIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export default function AccountSidebar({ user, orders, wishlist, onNavigate, onLogout, isMobile }) {
  const location = useLocation();
  
  const pendingOrders = orders?.filter(o => o.status !== 'Delivered' && o.status !== 'Closed').length || 0;
  
  const overviewItems = [
    { label: 'Profile', icon: <UserIcon />, page: 'profile' },
    { label: 'Orders', icon: <OrdersIcon />, page: 'orders', badge: pendingOrders > 0 ? pendingOrders.toString() : null },
    { label: 'Wishlist', icon: <HeartIcon />, page: 'wishlist', badge: wishlist?.length > 0 ? wishlist.length.toString() : null },
  ];
  
  const logisticsItems = [
    { label: 'Addresses', icon: <MapPinIcon />, page: 'addresses' },
    { label: 'Payments', icon: <CreditCardIcon />, page: 'payments' },
  ];
  
  const systemItems = [
    { label: 'Settings', icon: <SettingsIcon />, page: 'settings' },
    { label: 'Support', icon: <HelpIcon />, page: 'support' },
  ];

  const items = [...overviewItems, ...logisticsItems, ...systemItems];

  if (isMobile) {
    return (
      <div style={{ 
        display: 'flex', gap: 6, padding: '16px 24px', 
        background: 'rgba(255,255,255,0.01)',
        borderBottom: `1px solid rgba(255,255,255,0.06)`, 
        overflowX: 'auto', WebkitOverflowScrolling: 'touch',
        position: 'sticky', top: 0, zIndex: 10, backdropFilter: 'blur(20px)'
      }}>
        {items.map(item => {
          const isActive = location.pathname.includes(item.page);
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              style={{
                padding: '8px 14px', borderRadius: 10, border: 'none',
                background: isActive ? tokens.accent : 'rgba(255,255,255,0.05)',
                color: isActive ? tokens.accentText : tokens.muted2,
                fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
                display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.2s',
                textTransform: 'uppercase', letterSpacing: '0.05em'
              }}
            >
              {React.cloneElement(item.icon, { size: 12 })}
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ 
      width: 280, flexShrink: 0, height: '100%', 
      background: 'linear-gradient(180deg, rgba(18,18,20,0.5) 0%, rgba(9,9,11,0.9) 100%)',
      borderRight: `1px solid rgba(255,255,255,0.06)`,
      boxShadow: '10px 0 30px -10px rgba(0,0,0,0.5)', 
      display: 'flex', flexDirection: 'column', boxSizing: 'border-box', padding: '0 0 24px'
    }}>
      <div className="no-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, overflowY: 'auto', padding: '24px 0 16px' }}>
        <SectionLabel title="Account" />
        {overviewItems.map(item => {
          const isActive = location.pathname.includes(item.page);
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              style={{
                width: '100%', padding: '12px 18px', borderRadius: '0 10px 10px 0', border: 'none',
                background: 'transparent', borderLeft: '3px solid transparent',
                color: tokens.muted2,
                fontSize: 13, fontWeight: 700, fontFamily: font, textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                position: 'relative'
              }}
            >
              <span style={{ transition: 'color 0.3s', display: 'flex', alignItems: 'center' }}>
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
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
        })}

        <SectionLabel title="Logistics" />
        {logisticsItems.map(item => {
          const isActive = location.pathname.includes(item.page);
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              style={{
                width: '100%', padding: '12px 18px', borderRadius: '0 10px 10px 0', border: 'none',
                background: 'transparent', borderLeft: '3px solid transparent',
                color: tokens.muted2,
                fontSize: 13, fontWeight: 700, fontFamily: font, textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                position: 'relative'
              }}
            >
              <span style={{ transition: 'color 0.3s', display: 'flex', alignItems: 'center' }}>
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
            </button>
          );
        })}

        <SectionLabel title="System" />
        {systemItems.map(item => {
          const isActive = location.pathname.includes(item.page);
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              style={{
                width: '100%', padding: '12px 18px', borderRadius: '0 10px 10px 0', border: 'none',
                background: 'transparent', borderLeft: '3px solid transparent',
                color: tokens.muted2,
                fontSize: 13, fontWeight: 700, fontFamily: font, textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                position: 'relative'
              }}
            >
              <span style={{ transition: 'color 0.3s', display: 'flex', alignItems: 'center' }}>
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div style={{ borderTop: `1px solid rgba(255,255,255,0.06)`, paddingTop: 20, paddingBottom: 8, paddingLeft: 16, paddingRight: 16, background: 'transparent' }}>
        <div style={{ 
          background: 'rgba(0,0,0,0.3)', borderRadius: 16, padding: '12px 14px', 
          border: `1px solid rgba(255,255,255,0.04)`, display: 'flex', alignItems: 'center', gap: 12,
          boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.02)', position: 'relative'
        }}>
          <div style={{ 
            width: 32, height: 32, borderRadius: '50%', background: tokens.logoGradient, 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            fontSize: 10, fontWeight: 900, color: tokens.accentText, 
            boxShadow: `0 0 10px ${tokens.accentSubtle}`,
            overflow: 'hidden'
          }}>
            {user?.avatar ? <img src={user.avatar} style={{width:'100%', height:'100%', objectFit:'cover'}} /> : (user?.name?.charAt(0) || 'V')}
          </div>
          <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, margin: '0 0 1px 0', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.name || 'Member'}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: tokens.success, boxShadow: '0 0 8px rgba(52, 211, 153, 0.4)' }} />
              <p style={{ fontSize: 9, color: tokens.muted2, fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verified Collector</p>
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
          <LogoutIcon size={12} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
