import React, { useState } from 'react';
import { tokens, font } from '../tokens';
import Logo from '../components/Logo';

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-2.415-2.528 0-1.45 1.467-2.527 3.125-2.527s3.125 1.077 3.125 2.527c0 1.45-1.467 2.528-3.125 2.528h-.71zm.71 1.424c-1.354 0-2.43 1.077-2.43 2.404s1.076 2.404 2.43 2.404c1.355 0 2.431-1.077 2.431-2.404s-1.076-2.404-2.431-2.404zm5.12 11.231c-.516 0-1.748-1.554-1.748-4.04s1.232-4.04 1.748-4.04 1.748 1.554 1.748 4.04-1.232 4.04-1.748 4.04zm-14.864 0c-.516 0-1.748-1.554-1.748-4.04s1.232-4.04 1.748-4.04 1.748 1.554 1.748 4.04-1.232 4.04-1.748 4.04z" />
  </svg>
);

export default function AuthPage({ onLogin, onNavigate, isMobile }) {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin({ 
        name: mode === 'register' ? fullName : (email.split('@')[0] || 'User'), 
        email: email 
      });
      onNavigate('home');
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin({ 
        name: 'Google User', 
        email: 'user@google.com' 
      });
      onNavigate('home');
    }, 1000);
  };

  const socialButtonStyle = {
    width: '100%',
    height: isMobile ? 48 : 52,
    borderRadius: 14,
    background: tokens.surface2,
    border: `1px solid ${tokens.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    color: tokens.ink,
    fontSize: 14,
    fontWeight: 700,
    fontFamily: font,
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 120px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: isMobile ? '20px' : '40px 20px',
      position: 'relative',
      overflow: 'hidden',
      background: tokens.bg,
    }}>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Subtle Cinematic Glows */}
      <div style={{ 
        position: 'absolute', top: '20%', left: '5%', width: '30%', height: '30%', 
        background: tokens.accentMuted, filter: 'blur(100px)', borderRadius: '50%', opacity: 0.15, zIndex: 0 
      }} />
      <div style={{ 
        position: 'absolute', bottom: '20%', right: '5%', width: '30%', height: '30%', 
        background: 'rgba(255,255,255,0.02)', filter: 'blur(100px)', borderRadius: '50%', opacity: 0.1, zIndex: 0 
      }} />

      {/* Auth Card */}
      <div 
        className="no-scrollbar"
        style={{ 
          width: '100%', 
          maxWidth: 400, 
          background: 'rgba(18, 18, 20, 0.88)', 
          backdropFilter: 'blur(40px)', 
          WebkitBackdropFilter: 'blur(40px)',
          borderRadius: 32, 
          padding: isMobile ? '24px 20px' : '40px 40px', 
          border: `1px solid ${tokens.borderStrong}`,
          boxShadow: '0 40px 100px rgba(0,0,0,0.85)',
          position: 'relative',
          zIndex: 1,
          transition: 'all 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
          maxHeight: isMobile ? 'none' : '90vh',
          overflowY: 'auto',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: isMobile ? 20 : 28 }}>
           <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Logo color={tokens.ink} size={isMobile ? 65 : 100} />
           </div>
        </div>

        {/* Social Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: isMobile ? 20 : 24 }}>
           <button onClick={handleGoogleLogin} disabled={loading} style={{ ...socialButtonStyle, opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer' }} type="button">
              <GoogleIcon />
              Continue with Google
           </button>
           <button style={socialButtonStyle} type="button">
              <AppleIcon />
              Continue with Apple
           </button>
        </div>

        {/* Pro Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: isMobile ? 20 : 24 }}>
           <div style={{ flex: 1, height: 1, background: tokens.border }} />
           <span style={{ fontSize: 9, color: tokens.muted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em' }}>or email</span>
           <div style={{ flex: 1, height: 1, background: tokens.border }} />
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {mode === 'register' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Full Name</label>
              <input 
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="John Doe"
                style={{ 
                  background: tokens.surface2, border: `1px solid ${tokens.borderStrong}`, borderRadius: 14, 
                  padding: '12px 16px', color: tokens.ink, fontSize: 14, fontFamily: font, outline: 'none',
                  transition: 'all 0.2s ease',
                  boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.2)'
                }}
                onFocus={e => e.currentTarget.style.borderColor = tokens.accent}
                onBlur={e => e.currentTarget.style.borderColor = tokens.borderStrong}
              />
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email</label>
            <input 
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="hello@vera.com"
              style={{ 
                background: tokens.surface2, border: `1px solid ${tokens.borderStrong}`, borderRadius: 14, 
                padding: '12px 16px', color: tokens.ink, fontSize: 14, fontFamily: font, outline: 'none',
                transition: 'all 0.2s ease',
                boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.2)'
              }}
              onFocus={e => e.currentTarget.style.borderColor = tokens.accent}
              onBlur={e => e.currentTarget.style.borderColor = tokens.borderStrong}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <label style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Password</label>
            </div>
            <input 
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ 
                background: tokens.surface2, border: `1px solid ${tokens.borderStrong}`, borderRadius: 14, 
                padding: '12px 16px', color: tokens.ink, fontSize: 14, fontFamily: font, outline: 'none',
                transition: 'all 0.2s ease',
                boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.2)'
              }}
              onFocus={e => e.currentTarget.style.borderColor = tokens.accent}
              onBlur={e => e.currentTarget.style.borderColor = tokens.borderStrong}
            />
          </div>

          <button 
            disabled={loading}
            type="submit"
            style={{ 
              marginTop: 12, 
              padding: '16px 0', 
              borderRadius: 14, 
              background: loading ? tokens.surface3 : tokens.accent, 
              color: tokens.accentText, 
              fontSize: 14, 
              fontWeight: 900, 
              border: 'none', 
              cursor: loading ? 'not-allowed' : 'pointer', 
              fontFamily: font,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(196,168,90,0.25)'
            }}
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
           <p style={{ fontSize: 13, color: tokens.muted, fontWeight: 500, margin: 0 }}>
             {mode === 'login' ? "New to VERA?" : "Already member?"} 
             <button 
               onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
               type="button"
               style={{ background: 'none', border: 'none', color: tokens.accent, fontWeight: 800, fontSize: 13, cursor: 'pointer', marginLeft: 6, padding: 0, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: font }}
             >
               {mode === 'login' ? 'Join Now' : 'Login'}
             </button>
           </p>

           <div style={{ width: 40, height: 1, background: tokens.border, margin: '8px auto' }} />

           <button 
             onClick={() => {
               onLogin({ name: 'Admin Staff', email: 'admin@vera.store', role: 'admin' });
               onNavigate('admin');
             }}
             type="button"
             style={{ 
               background: 'none', border: 'none', color: tokens.muted2, fontSize: 11, fontWeight: 700, 
               textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', fontFamily: font,
               transition: 'color 0.2s ease'
             }}
             onMouseEnter={e => e.currentTarget.style.color = tokens.accent}
             onMouseLeave={e => e.currentTarget.style.color = tokens.muted2}
           >
             Staff Sign In
           </button>
        </div>
      </div>
    </div>
  );
}
