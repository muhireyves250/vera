import React, { useState } from 'react';
import { tokens, font } from '../tokens';
import Logo from './Logo';
import { useLocalStorageState } from '../hooks/useLocalStorageState';

function FooterSection({ title, children, isMobile }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isMobile) {
    return (
      <div>
        <h4 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: tokens.ink, marginBottom: 24 }}>{title}</h4>
        {children}
      </div>
    );
  }

  return (
    <div style={{ borderBottom: `1px solid ${tokens.border}` }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 0',
          background: 'none',
          border: 'none',
          color: tokens.ink,
          fontSize: 13,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          cursor: 'pointer',
          fontFamily: font
        }}
      >
        {title}
        <span style={{ fontSize: 18, color: tokens.muted2, fontWeight: 300, transition: 'transform 0.3s ease', transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
      </button>
      <div style={{ 
        height: isOpen ? 'auto' : 0, 
        overflow: 'hidden', 
        paddingBottom: isOpen ? 24 : 0, 
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isOpen ? 1 : 0
      }}>
        {children}
      </div>
    </div>
  );
}

export default function Footer({ onNavigate, isMobile, variant = 'full' }) {
  const [global] = useLocalStorageState('vera_admin_cms_global', {
    siteName: 'VERA',
    footer: {
      description: 'Premium streetwear silhouettes merged with timeless scripture. Designed for the bold, built for everyday believers.',
      email: 'hello@vera.store',
      phone: '+250 780 000 000',
      socialX: 'https://x.com/vera',
      socialInsta: 'https://instagram.com/vera'
    }
  });

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  if (variant === 'minimal') {
    return (
      <footer style={{ 
        background: '#000', 
        color: tokens.muted, 
        padding: '40px 0', 
        borderTop: `1px solid ${tokens.border}`,
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <p style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.02em', lineHeight: 1.6 }}>
            © {new Date().getFullYear()} VERA Brand. All rights reserved. 
            <span style={{ opacity: 0.5, margin: '0 12px' }}>|</span> 
            Made by <a 
              href="https://yves-mu.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ 
                color: tokens.muted, 
                textDecoration: 'none', 
                borderBottom: `1px solid ${tokens.borderStrong}`, 
                paddingBottom: 1, 
                transition: 'all 0.2s ease', 
                fontWeight: 600 
              }} 
              onMouseEnter={e => { e.currentTarget.style.color = tokens.ink; e.currentTarget.style.borderColor = tokens.ink; }} 
              onMouseLeave={e => { e.currentTarget.style.color = tokens.muted; e.currentTarget.style.borderColor = tokens.borderStrong; }}
            >
              YveStack
            </a>
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer style={{ background: '#000', color: tokens.ink, padding: isMobile ? '40px 0 20px' : '60px 0 30px', borderTop: `1px solid ${tokens.border}` }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        
        {/* Newsletter Section */}
        <div style={{ 
          maxWidth: 640, 
          marginBottom: isMobile ? 60 : 100,
          background: tokens.surface2,
          padding: isMobile ? '32px 24px' : '48px',
          borderRadius: 24,
          border: `1px solid ${tokens.border}`,
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {subscribed ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: tokens.greenBg, color: tokens.success, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 12 }}>Welcome to VERA</h3>
              <p style={{ fontSize: 15, color: tokens.muted2, fontWeight: 500 }}>You're on the list. Keep an eye on your inbox.</p>
            </div>
          ) : (
            <>
              <h3 style={{ position: 'relative', zIndex: 1, fontSize: isMobile ? 28 : 36, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: 12, color: tokens.ink }}>
                Join the VERA Community
              </h3>
              <p style={{ position: 'relative', zIndex: 1, fontSize: 15, color: tokens.muted2, marginBottom: 32, lineHeight: 1.6, fontWeight: 500 }}>
                Early access to limited drops, scripture studies, and brand updates.
              </p>
              <form onSubmit={handleSubscribe} style={{ 
                  position: 'relative', 
                  zIndex: 1, 
                  display: 'flex', 
                  alignItems: 'center',
                  background: tokens.bg, 
                  borderRadius: 16, 
                  border: `1px solid ${tokens.borderStrong}`,
                  padding: '6px',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)',
                  transition: 'border-color 0.2s ease',
                }}>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  style={{ 
                    flex: 1, 
                    background: 'transparent',
                    border: 'none', 
                    padding: '0 20px', 
                    height: 48, 
                    color: tokens.ink, 
                    fontSize: 14, 
                    fontWeight: 600,
                    fontFamily: font,
                    outline: 'none',
                    width: '100%'
                  }} 
                  onFocus={e => e.currentTarget.parentElement.style.borderColor = tokens.accent}
                  onBlur={e => e.currentTarget.parentElement.style.borderColor = tokens.borderStrong}
                />
                <button type="submit" style={{ 
                    background: tokens.ink, 
                    color: tokens.bg, 
                    border: 'none', 
                    borderRadius: 12, 
                    padding: isMobile ? '0 20px' : '0 32px', 
                    height: 48,
                    fontWeight: 800, 
                    fontSize: 13, 
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    transition: 'all 0.2s ease',
                    flexShrink: 0
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = tokens.accent; e.currentTarget.style.color = tokens.accentText; }}
                  onMouseLeave={e => { e.currentTarget.style.background = tokens.ink; e.currentTarget.style.color = tokens.bg; }}>
                  Subscribe
                </button>
              </form>
            </>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: isMobile ? 0 : 48, marginBottom: 40 }}>
          {/* Logo & Description */}
          <div style={{ gridColumn: isMobile ? 'auto' : 'span 2', marginBottom: isMobile ? 48 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 24 }}>
              <Logo color={tokens.ink} taglineColor={tokens.accent} size={isMobile ? 90 : 110} />
            </div>
            <p style={{ fontSize: 16, color: tokens.muted2, lineHeight: 1.6, maxWidth: 360, marginBottom: 32 }}>
              {global?.footer?.description || 'Premium streetwear silks merged with timeless scripture.'}
            </p>
            <div>
              <p style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', color: tokens.muted, marginBottom: 20 }}>Connect With Us</p>
              <div style={{ display: 'flex', gap: 24 }}>
                <a href={global?.footer?.socialX || '#'} target="_blank" rel="noopener noreferrer" style={{ color: tokens.inkSecondary, transition: 'color 0.2s ease' }} aria-label="X">
                   <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href={global?.footer?.socialInsta || '#'} target="_blank" rel="noopener noreferrer" style={{ color: tokens.inkSecondary, transition: 'color 0.2s ease' }} aria-label="Instagram">
                   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              </div>
            </div>
          </div>

          <FooterSection title="Explore" isMobile={isMobile}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li><button onClick={() => onNavigate('shop')} style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 15, cursor: 'pointer', padding: 0, fontWeight: 500, fontFamily: font }}>Shop All</button></li>
              <li><button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 15, cursor: 'pointer', padding: 0, fontWeight: 500, fontFamily: font }}>Bestsellers</button></li>
              <li><button onClick={() => onNavigate('shop')} style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 15, cursor: 'pointer', padding: 0, fontWeight: 500, fontFamily: font }}>New Arrivals</button></li>
            </ul>
          </FooterSection>

          <FooterSection title="Company" isMobile={isMobile}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li><button onClick={() => onNavigate('about')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: tokens.muted2, fontSize: 15, fontWeight: 500, fontFamily: font }}>About Us</button></li>
              <li><button onClick={() => onNavigate('privacy')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: tokens.muted2, fontSize: 15, fontWeight: 500, fontFamily: font }}>Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('terms')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: tokens.muted2, fontSize: 15, fontWeight: 500, fontFamily: font }}>Terms of Use</button></li>
            </ul>
          </FooterSection>

          <FooterSection title="Support" isMobile={isMobile}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li><span style={{ color: tokens.muted2, fontSize: 15, fontWeight: 500 }}>Email: {global?.footer?.email || 'hello@vera.store'}</span></li>
              <li><span style={{ color: tokens.muted2, fontSize: 15, fontWeight: 500 }}>Phone: {global?.footer?.phone || '+250 780 000 000'}</span></li>
            </ul>
          </FooterSection>
        </div>

        {/* Bottom Bar */}
        <div style={{ paddingTop: 20, borderTop: `1px solid ${tokens.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <button onClick={scrollToTop} style={{ 
              background: 'none', 
              border: `1px solid ${tokens.border}`, 
              borderRadius: 20,
              padding: '8px 20px',
              color: tokens.ink, 
              fontSize: 12, 
              fontWeight: 700, 
              cursor: 'pointer', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em',
              marginBottom: 16,
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.background = tokens.surface}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
            Back to Top ↑
          </button>
          <p style={{ fontSize: 13, color: tokens.muted, fontWeight: 500, textAlign: 'center', lineHeight: 1.6 }}>
            © {new Date().getFullYear()} VERA Brand. All rights reserved. 
            <span style={{ opacity: 0.5, margin: '0 8px' }}>|</span> 
            Made by <a href="https://yves-mu.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: tokens.muted, textDecoration: 'none', borderBottom: `1px solid ${tokens.muted2}`, paddingBottom: 1, transition: 'all 0.2s ease', fontWeight: 600 }}>YveStack</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

