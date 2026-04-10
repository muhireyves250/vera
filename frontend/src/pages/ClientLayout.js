import React from 'react';
import { Outlet } from 'react-router-dom';
import { tokens, font } from '../tokens';
import AccountSidebar from '../components/AccountSidebar';
import { ProStyles } from '../components/admin/ProComponents';

export default function ClientLayout({ user, orders, wishlist, onLogout, isMobile, onNavigate }) {
  return (
    <>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .sidebar-item { transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .sidebar-item:hover { transform: translateX(6px); background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, transparent 100%) !important; color: #fff !important; }
        .sidebar-item.active { background: linear-gradient(90deg, rgba(220,180,120,0.1) 0%, transparent 100%) !important; border-left: 3px solid #DCB478 !important; color: #DCB478 !important; }
        .sidebar-item svg { transition: stroke 0.3s ease; }
        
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
      <ProStyles />
      <div style={{ 
        background: tokens.bg, 
        height: isMobile ? 'auto' : 'calc(100dvh - 90px)', 
        display: 'flex', flexDirection: 'column', overflow: isMobile ? 'visible' : 'hidden',
        padding: isMobile ? '20px 0 0' : '24px',
        boxSizing: 'border-box'
      }}>
        <div style={{ 
          display: 'flex', maxWidth: 1200, margin: '0 auto', width: '100%', flex: 1, minHeight: 0, color: tokens.ink, fontFamily: font,
          border: isMobile ? 'none' : `1px solid rgba(255,255,255,0.08)`,
          borderRadius: isMobile ? 0 : 32,
          boxShadow: isMobile ? 'none' : '0 40px 100px -20px rgba(0,0,0,0.8)',
          background: isMobile ? 'transparent' : 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)',
          backdropFilter: isMobile ? 'none' : 'blur(40px)',
          overflow: isMobile ? 'visible' : 'hidden', position: 'relative',
          flexDirection: isMobile ? 'column' : 'row'
        }}>

          {/* Sidebar */}
          <AccountSidebar 
            user={user} 
            orders={orders}
            wishlist={wishlist}
            onLogout={onLogout} 
            isMobile={isMobile} 
            onNavigate={onNavigate} 
          />

          {/* Main Content Area */}
          <div className="no-scrollbar" style={{ 
            flex: 1, 
            overflowY: isMobile ? 'visible' : 'auto', 
            padding: isMobile ? '0 24px 40px' : '32px', 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: 0, 
            boxSizing: 'border-box' 
          }}>
            <div className="pro-scaler" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, width: '100%', boxSizing: 'border-box' }}>
               <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
