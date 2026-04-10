import React, { useState, useEffect } from 'react';
import { tokens, font } from '../tokens';
import Logo from './Logo';
import { useLocalStorageState } from '../hooks/useLocalStorageState';

const CartIcon = ({ color = 'currentColor', size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const SearchIcon = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const MenuIcon = ({ isOpen, color = 'currentColor', size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.3s ease' }}>
    {isOpen ? (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ) : (
      <>
        <line x1="4" y1="8" x2="20" y2="8" />
        <line x1="4" y1="16" x2="20" y2="16" />
      </>
    )}
  </svg>
);

function NavButton({ children, active, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: active ? tokens.surface2 : hover ? tokens.surface : 'none',
        border: active ? `1px solid ${tokens.borderStrong}` : hover ? `1px solid ${tokens.border}` : '1px solid transparent',
        color: active ? tokens.ink : hover ? tokens.ink : tokens.inkSecondary,
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: font,
        padding: '8px 16px',
        borderRadius: 12,
        transition: 'all 0.2s ease',
      }}
    >
      {children}
    </button>
  );
}

const UserIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const OrdersIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
  </svg>
);

const SettingsIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const LogoutIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const InstagramIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const TwitterIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);
const TiktokIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
);
const LinkedinIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
const FacebookIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const BellIcon = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

function UserAvatar({ name, avatar, size = 38, onClick }) {
  const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';
  return (
    <button
      onClick={onClick}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: avatar ? 'none' : tokens.logoGradient,
        border: `2px solid ${tokens.surface3}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        padding: 0,
        boxShadow: avatar ? 'none' : `0 0 15px ${tokens.accentSubtle}`,
        transition: 'all 0.3s ease',
        flexShrink: 0,
        overflow: 'hidden',
        position: 'relative'
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {avatar ? (
        <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <span style={{ fontSize: size * 0.35, fontWeight: 900, color: tokens.accentText, fontFamily: font }}>{initials}</span>
      )}
    </button>
  );
}

export default function Navbar({ user, onLogout, currentPage, cartCount, onNavigate, searchQuery, onSearchChange, isMobile, menuOpen, setMenuOpen }) {
  const [global] = useLocalStorageState('vera_admin_cms_global', {
    siteName: 'VERA',
    announcement: { enabled: true, text: 'FREE WORLDWIDE SHIPPING ON ORDERS OVER $150' }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = now.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const notifications = [
    { id: 1, text: 'Low stock on Vera Core Tee 01', time: '2m ago', type: 'alert' },
    { id: 2, text: 'New order #VR-290299 received', time: '15m ago', type: 'info' },
    { id: 3, text: 'Fraud alert: Suspicious IP 192.x', time: '1h ago', type: 'warning' },
  ];

 
  const handleSearchInput = (val) => {
    onSearchChange(val);
    if (val && currentPage !== 'home' && currentPage !== 'shop' && !isAdminView) {
      onNavigate('shop');
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    if (!dropdownOpen) return;
    const close = () => setDropdownOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [dropdownOpen]);

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'Shop', page: 'shop' },
  ];

  const isAdminView = currentPage && currentPage.startsWith('admin');

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
      }}
    >
      {/* Announcement Bar */}
      {global?.announcement?.enabled && (
        <div style={{ 
          background: tokens.accent, 
          color: tokens.accentText, 
          position: 'relative',
          zIndex: 1001,
          animation: 'slideDown 0.4s ease'
        }}>
          <div style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '8px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: isMobile ? 'center' : 'space-between',
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}>
            {!isMobile ? (
              <>
                {/* Left: Date & Time */}
                <div style={{ flex: 1, display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'flex-start', opacity: 0.8 }}>
                  <span>{dateStr}</span>
                  <span>{timeStr}</span>
                </div>

                {/* Center: Announcement Text */}
                <div style={{ flex: 1, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {global?.announcement?.text || 'WELCOME TO VERA'}
                </div>

                {/* Right: Social Media Icons */}
                <div style={{ flex: 1, display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'flex-end' }}>
                  <a href="#" aria-label="Instagram" style={{ color: 'inherit', display: 'flex', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.7} onMouseLeave={e => e.currentTarget.style.opacity=1}><InstagramIcon /></a>
                  <a href="#" aria-label="Twitter" style={{ color: 'inherit', display: 'flex', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.7} onMouseLeave={e => e.currentTarget.style.opacity=1}><TwitterIcon /></a>
                  <a href="#" aria-label="TikTok" style={{ color: 'inherit', display: 'flex', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.7} onMouseLeave={e => e.currentTarget.style.opacity=1}><TiktokIcon /></a>
                  <a href="#" aria-label="LinkedIn" style={{ color: 'inherit', display: 'flex', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.7} onMouseLeave={e => e.currentTarget.style.opacity=1}><LinkedinIcon /></a>
                  <a href="#" aria-label="Facebook" style={{ color: 'inherit', display: 'flex', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.7} onMouseLeave={e => e.currentTarget.style.opacity=1}><FacebookIcon /></a>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center' }}>
                {global?.announcement?.text || 'WELCOME TO VERA'}
              </div>
            )}
          </div>
          <style>{`@keyframes slideDown { from { transform: translateY(-100%); } to { transform: translateY(0); } }`}</style>
        </div>
      )}

      <div style={{
        background: scrolled ? 'rgba(9, 9, 11, 0.85)' : 'rgba(9, 9, 11, 0.3)',
        backdropFilter: scrolled ? 'blur(24px)' : 'blur(12px)',
        WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'blur(12px)',
        padding: isMobile ? (scrolled ? '8px 0' : '16px 0') : (scrolled ? '10px 0' : '20px 0'),
        borderBottom: `1px solid ${scrolled ? 'rgba(255, 255, 255, 0.08)' : 'transparent'}`,
        boxShadow: scrolled ? '0 20px 40px rgba(0,0,0,0.5)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
      }}>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Left: Logo */}
        <div style={{ flex: isMobile ? '0 0 auto' : '1', transition: 'transform 0.3s ease', transform: menuOpen ? 'scale(1.05)' : 'scale(1)' }}>
          <button
            type="button"
            onClick={() => { onNavigate('home'); setMenuOpen(false); }}
            style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <Logo color={tokens.ink} size={isMobile ? 80 : 100} />
          </button>
        </div>

        {/* Center/Desktop: Search */}
        {!isMobile && (
          <div style={{ flex: '2', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12, background: tokens.surface2, border: `1px solid ${tokens.borderStrong}`,
              borderRadius: 14, padding: '0 18px', height: 44, width: '100%', maxWidth: 460,
              transition: 'border-color 0.2s ease',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <SearchIcon color={tokens.muted} />
              <input 
                value={searchQuery} 
                onChange={e => handleSearchInput(e.target.value)} 
                placeholder={isAdminView ? "Search Dashboard..." : "Search VERA..."} 
                style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, fontWeight: 500, color: tokens.ink, fontFamily: font }} 
              />
            </div>
          </div>
        )}

        {/* Right Actions */}
        <div style={{ flex: isMobile || isAdminView ? '0 0 auto' : '1', display: 'flex', alignItems: 'center', gap: isMobile ? 12 : 16, justifyContent: 'flex-end' }}>
          {!isMobile && !isAdminView && (
            <div style={{ display: 'flex', gap: 16 }}>
              {navItems.map(item => (
                <NavButton key={item.page} onClick={() => onNavigate(item.page)} active={currentPage === item.page}>
                   {item.label}
                </NavButton>
              ))}
            </div>
          )}

          {isMobile && !menuOpen && (
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              style={{ background: 'none', border: 'none', color: tokens.ink, padding: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <SearchIcon size={22} />
            </button>
          )}

          {/* Auth Section / Profile Circle */}
          {!isMobile && !isAdminView && (
            <div style={{ position: 'relative' }}>
               {!user ? (
                 <NavButton onClick={() => onNavigate('login')} active={currentPage === 'login'}>Login</NavButton>
               ) : (
                 <>
                   <UserAvatar name={user.name} avatar={user.avatar} onClick={(e) => { e.stopPropagation(); setDropdownOpen(!dropdownOpen); }} />
                   
                   {/* Client Dropdown Menu */}
                   {dropdownOpen && (
                     <div style={{ 
                       position: 'absolute', top: 'calc(100% + 12px)', right: 0, width: 240,
                       background: 'rgba(18, 18, 20, 0.95)', backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)',
                       borderRadius: 20, border: `1px solid ${tokens.borderStrong}`, padding: '12px',
                       boxShadow: '0 20px 50px rgba(0,0,0,0.5)', zIndex: 1100,
                       animation: 'dropdownFade 0.2s ease forwards'
                     }}>
                       <style>{`@keyframes dropdownFade { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
                       
                       <div style={{ padding: '8px 12px 16px', borderBottom: `1px solid ${tokens.border}`, marginBottom: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                             <p style={{ fontSize: 14, fontWeight: 800, color: tokens.ink }}>{user.name}</p>
                             <span style={{ 
                               fontSize: 8, fontWeight: 900, background: tokens.accent, color: tokens.accentText, 
                               padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '0.05em' 
                             }}>PRO</span>
                          </div>
                          <p style={{ fontSize: 11, color: tokens.muted, fontWeight: 500 }}>{user.email}</p>
                       </div>

                       {[
                         ...(user?.role === 'admin' 
                           ? [{ label: 'Admin Hub', icon: <SettingsIcon />, page: 'admin' }] 
                           : [
                               { label: 'Profile', icon: <UserIcon />, page: 'profile' },
                               { label: 'My Orders', icon: <OrdersIcon />, page: 'orders' },
                               { label: 'Settings', icon: <SettingsIcon />, page: 'settings' }
                             ])
                       ].map(item => (
                         <button
                           key={item.label}
                           onClick={() => { onNavigate(item.page); setDropdownOpen(false); }}
                           style={{ 
                             width: '100%', padding: '10px 12px', borderRadius: 10, background: 'none', border: 'none',
                             color: tokens.muted2, fontSize: 13, fontWeight: 600, textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
                             display: 'flex', alignItems: 'center', gap: 12
                           }}
                           onMouseEnter={e => { 
                             e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; 
                             e.currentTarget.style.color = tokens.ink;
                             e.currentTarget.children[0].style.color = tokens.accent;
                           }}
                           onMouseLeave={e => { 
                             e.currentTarget.style.background = 'none'; 
                             e.currentTarget.style.color = tokens.muted2;
                             e.currentTarget.children[0].style.color = 'inherit';
                           }}
                         >
                           <span style={{ color: tokens.muted, transition: 'color 0.2s' }}>{item.icon}</span>
                           {item.label}
                         </button>
                       ))}

                       <div style={{ height: 1, background: tokens.border, margin: '8px 0' }} />
                       
                       <button
                         onClick={onLogout}
                         style={{ 
                           width: '100%', padding: '12px', borderRadius: 10, background: 'none', border: 'none',
                           color: '#f87171', fontSize: 13, fontWeight: 800, textAlign: 'left', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em',
                           display: 'flex', alignItems: 'center', gap: 12
                         }}
                         onMouseEnter={e => { e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }}
                         onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
                       >
                         <LogoutIcon size={18} />
                         Sign Out
                       </button>
                     </div>
                   )}
                 </>
               )}
            </div>
          )}

          {/* Cart Button */}
          {!isAdminView && (
            <div style={{ position: 'relative' }}>
              <button
              type="button"
              onClick={() => { onNavigate('cart'); setMenuOpen(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: isMobile ? 0 : 12, padding: isMobile ? '8px' : '10px 20px',
                borderRadius: 12, border: 'none', background: tokens.ink, color: tokens.bg, fontSize: 13, fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                transition: 'transform 0.2s ease, background 0.2s ease',
              }}
              onMouseEnter={e => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.background = tokens.accent;
                  e.currentTarget.style.color = tokens.accentText;
                }
              }}
              onMouseLeave={e => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = tokens.ink;
                  e.currentTarget.style.color = tokens.bg;
                }
              }}
            >
              {!isMobile && "Cart"}
              <CartIcon color={tokens.bg} size={isMobile ? 22 : 20} />
              {cartCount > 0 && (
                <span style={{ 
                  position: isMobile ? 'absolute' : 'static',
                  top: isMobile ? -4 : 'auto',
                  right: isMobile ? -4 : 'auto',
                  marginLeft: isMobile ? 0 : 4, 
                  minWidth: 18, height: 18, borderRadius: 10, background: tokens.accent, 
                  color: tokens.accentText, fontSize: 10, fontWeight: 900, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
                  boxShadow: isMobile ? '0 2px 8px rgba(0,0,0,0.3)' : 'none'
                }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          )}

          {/* Admin Specific Features */}
          {isAdminView && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
               {/* Notification Bell in Navbar for Admins */}
               <div style={{ position: 'relative' }}>
                 <button 
                   onClick={() => setShowNotifs(!showNotifs)}
                   style={{ 
                     background: 'rgba(255,255,255,0.05)', 
                     border: `1px solid ${showNotifs ? tokens.accent : 'rgba(255,255,255,0.1)'}`, 
                     borderRadius: 12, padding: 10, cursor: 'pointer', 
                     color: showNotifs ? tokens.accent : tokens.ink, 
                     transition: 'all 0.2s', position: 'relative',
                     display: 'flex', alignItems: 'center', justifyContent: 'center'
                   }}
                 >
                    <BellIcon size={20} />
                    {notifications.length > 0 && <span style={{ position: 'absolute', top: -4, right: -4, background: tokens.accent, color: tokens.accentText, fontSize: 9, fontWeight: 900, width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${tokens.bg}` }}>{notifications.length}</span>}
                 </button>

                 {showNotifs && (
                   <div style={{ 
                     position: 'absolute', top: '120%', right: 0, width: 280, background: 'rgba(15,15,18,0.95)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: '16px', zIndex: 1200
                   }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <p style={{ margin: 0, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', color: tokens.muted2, letterSpacing: '0.1em' }}>Dashboard Alerts</p>
                        <button onClick={() => setShowNotifs(false)} style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 10, fontWeight: 800, cursor: 'pointer' }}>Dismiss</button>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                         {notifications.map(n => (
                           <div key={n.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: 10 }}>
                              <p style={{ margin: '0 0 2px 0', fontSize: 12, color: tokens.ink, fontWeight: 700 }}>{n.text}</p>
                              <p style={{ margin: 0, fontSize: 10, color: tokens.muted }}>{n.time}</p>
                           </div>
                         ))}
                      </div>
                   </div>
                 )}
               </div>

               <button
                 onClick={() => onNavigate('home')}
                 style={{
                   padding: '10px 20px', borderRadius: 12, background: 'none', border: `1px solid ${tokens.borderStrong}`,
                   color: tokens.ink, fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em',
                   cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: font
                 }}
                 onMouseEnter={e => { e.currentTarget.style.background = tokens.surface2; }}
                 onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
               >
                 Storefront
               </button>
            </div>
          )}

          {isMobile && (
            <button
              onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }}
              style={{ background: 'none', border: 'none', color: tokens.ink, padding: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1100 }}
            >
              <MenuIcon isOpen={menuOpen} />
            </button>
          )}
        </div>
      </div>
    </div>

    {/* Mobile Search Overlay */}
      <div style={{ 
        height: isMobile && searchOpen ? 'auto' : 0, 
        overflow: 'hidden', 
        transition: 'height 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        background: tokens.surface2,
        borderBottom: isMobile && searchOpen ? `1px solid ${tokens.borderStrong}` : 'none'
      }}>
        <div style={{ padding: '12px 24px' }}>
          <div style={{ 
            display: 'flex', alignItems: 'center', gap: 12, background: tokens.bg, borderRadius: 12, 
            padding: '0 16px', height: 44, border: `1px solid ${tokens.accentSubtle}` 
          }}>
            <SearchIcon color={tokens.muted} size={18} />
            <input 
              autoFocus={searchOpen}
              value={searchQuery} 
              onChange={e => handleSearchInput(e.target.value)} 
              placeholder="Search products..." 
              style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 14, color: tokens.ink, fontFamily: font }} 
            />
            {searchQuery && (
               <button onClick={() => handleSearchInput('')} style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 12, fontWeight: 700 }}>CLEAR</button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
        height: '100dvh',
        background: 'rgba(9, 9, 11, 0.99)', 
        backdropFilter: 'blur(40px)', 
        WebkitBackdropFilter: 'blur(40px)', 
        zIndex: 1000, 
        display: 'flex', flexDirection: 'column', 
        padding: isMobile ? '32px 32px 40px' : '120px 40px 60px', 
        opacity: menuOpen ? 1 : 0,
        visibility: menuOpen ? 'visible' : 'hidden',
        pointerEvents: menuOpen ? 'auto' : 'none',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-10px)',
        transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
        overflow: 'hidden'
      }}>
        {/* Profile Card in Mobile Menu */}
        {user && (
          <div style={{ 
             display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40,
             opacity: menuOpen ? 1 : 0, transform: menuOpen ? 'translateY(0)' : 'translateY(-20px)',
             transition: 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1) 0.1s'
          }}>
             <UserAvatar name={user.name} avatar={user.avatar} size={60} />
             <div>
                <p style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase' }}>{user.name}</p>
                <p style={{ fontSize: 12, color: tokens.muted, fontWeight: 600 }}>{user.email}</p>
             </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 8 : 24 }}>
          {navItems.map((item, idx) => (
            <button
              key={item.page}
              onClick={() => { onNavigate(item.page); setMenuOpen(false); }}
              style={{ 
                background: 'none', border: 'none', 
                color: currentPage === item.page ? tokens.accent : tokens.ink, 
                fontSize: isMobile ? 38 : 56, fontWeight: 900, textAlign: 'left', textTransform: 'uppercase', 
                letterSpacing: '-0.04em', cursor: 'pointer',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateX(0)' : 'translateX(-30px)',
                transition: `all 0.6s cubic-bezier(0.19, 1, 0.22, 1) ${0.2 + idx * 0.1}s`,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '4px 0'
              }}
            >
              {item.label}
              {currentPage === item.page && <div style={{ width: isMobile ? 10 : 14, height: isMobile ? 10 : 14, borderRadius: '50%', background: tokens.accent, boxShadow: `0 0 20px ${tokens.accentMuted}` }} />}
            </button>
          ))}
          
          {/* Logout in Mobile Menu */}
          {user ? (
            <button
              onClick={onLogout}
              style={{ 
                background: 'none', border: 'none', color: '#f87171', 
                fontSize: isMobile ? 38 : 56, fontWeight: 900, textAlign: 'left', textTransform: 'uppercase', 
                letterSpacing: '-0.04em', cursor: 'pointer',
                opacity: menuOpen ? 1 : 0, transform: menuOpen ? 'translateX(0)' : 'translateX(-30px)',
                transition: `all 0.6s cubic-bezier(0.19, 1, 0.22, 1) 0.5s`,
                padding: '4px 0'
              }}
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              style={{ 
                background: 'none', border: 'none', color: tokens.ink, 
                fontSize: isMobile ? 38 : 56, fontWeight: 900, textAlign: 'left', textTransform: 'uppercase', 
                letterSpacing: '-0.04em', cursor: 'pointer',
                opacity: menuOpen ? 1 : 0, transform: menuOpen ? 'translateX(0)' : 'translateX(-30px)',
                transition: `all 0.6s cubic-bezier(0.19, 1, 0.22, 1) 0.5s`,
                padding: '4px 0'
              }}
            >
              Login
            </button>
          )}
        </div>

        {/* Featured Drop Snippet */}
        <div style={{ 
          marginTop: isMobile ? 24 : 32, 
          padding: '20px', 
          background: tokens.surface2, 
          borderRadius: 20, 
          border: `1px solid ${tokens.border}`,
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.7s cubic-bezier(0.19, 1, 0.22, 1) 0.4s',
          maxWidth: 320
        }}>
           <p style={{ fontSize: 10, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 8 }}>Featured</p>
           <h4 style={{ fontSize: 16, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4 }}>Vera Core Drop 01</h4>
           <button 
             onClick={() => { onNavigate('shop'); setMenuOpen(false); }}
             style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 12, fontWeight: 600, padding: 0, textDecoration: 'underline', cursor: 'pointer' }}
           >
             Shop Now
           </button>
        </div>

        {/* Footer Area */}
        <div style={{ 
          marginTop: 'auto', paddingTop: 24, borderTop: `1px solid ${tokens.border}`,
          opacity: menuOpen ? 1 : 0,
          transition: 'opacity 0.8s ease 0.6s'
        }}>
          <p style={{ fontSize: 11, color: tokens.muted, fontWeight: 500, lineHeight: 1.6 }}>
            © 2026 VERA Brand. All rights reserved.<br />
            Made by <span style={{ color: tokens.accent, fontWeight: 800 }}>YveStack</span>
          </p>
        </div>
      </div>
    </header>
  );
}

