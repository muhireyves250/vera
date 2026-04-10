import React, { useState } from 'react';
import { tokens, font } from '../tokens';

const Section = ({ number, title, children, isMobile, isOpen, onToggle }) => (
  <div style={{ 
    borderTop: `1px solid ${tokens.borderStrong || 'rgba(148, 163, 184, 0.18)'}`,
    overflow: 'hidden',
    transition: 'all 0.3s ease'
  }}>
    <button 
      onClick={onToggle}
      style={{
        width: '100%',
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'flex-start' : 'center',
        gap: isMobile ? 8 : 48,
        paddingTop: 32,
        paddingBottom: 32,
        background: 'none',
        border: 'none',
        textAlign: 'left',
        cursor: 'pointer',
        fontFamily: font,
        color: tokens.ink,
        transition: 'background 0.2s ease'
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
      onMouseLeave={e => e.currentTarget.style.background = 'none'}
    >
      <div style={{ flex: '0 0 120px' }}>
        <p style={{ fontSize: 13, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
          SEC. {number}
        </p>
      </div>
      <div style={{ flex: '1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <h3 style={{ fontSize: 20, fontWeight: 900, textTransform: 'uppercase', margin: 0, lineHeight: 1.2 }}>
          {title}
        </h3>
        <span style={{ 
          fontSize: 24, 
          fontWeight: 300, 
          color: tokens.muted2, 
          transition: 'transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0)'
        }}>+</span>
      </div>
    </button>
    
    <div style={{ 
      maxHeight: isOpen ? '1000px' : '0',
      opacity: isOpen ? 1 : 0,
      transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
      pointerEvents: isOpen ? 'auto' : 'none',
      paddingBottom: isOpen ? 40 : 0
    }}>
      <div style={{ 
        marginLeft: isMobile ? 0 : 168,
        maxWidth: 720 
      }}>
        {children}
      </div>
    </div>
  </div>
);

export default function PrivacyPage({ isMobile }) {
  const [openSection, setOpenSection] = useState(null);

  const toggle = (idx) => {
    setOpenSection(openSection === idx ? null : idx);
  };

  return (
    <div style={{ background: tokens.bg, minHeight: '100vh', fontFamily: font, color: tokens.ink }}>
      
      {/* Legal Header */}
      <div style={{ 
        paddingTop: isMobile ? 120 : 160, 
        paddingLeft: 24, 
        paddingRight: 24,
        paddingBottom: 60,
        borderBottom: `1px solid ${tokens.border}`,
        position: 'relative'
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <p style={{ 
            fontSize: 12, 
            fontWeight: 800, 
            textTransform: 'uppercase', 
            letterSpacing: '0.2em', 
            color: tokens.muted2, 
            marginBottom: 24 
          }}>
            Legal Documentation — L/01
          </p>
          <h1 style={{ 
            fontSize: isMobile ? 48 : 72, 
            fontWeight: 900, 
            textTransform: 'uppercase', 
            letterSpacing: '-0.03em',
            margin: '0 0 16px',
            color: tokens.ink,
            lineHeight: 1
          }}>
            Privacy <span style={{ color: tokens.accent }}>Policy</span>
          </h1>
          <p style={{ color: tokens.muted, fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Effective Date: March 2026
          </p>
        </div>
      </div>

      {/* Structured Content Area */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px', paddingTop: 40 }}>
        
        <p style={{ fontSize: 18, color: tokens.muted2, lineHeight: 1.8, marginBottom: 40, fontWeight: 500, maxWidth: 800 }}>
          At VERA, we prioritize the integrity of your data. This document outlines the protocols governing information within our system.
          Click a section below to review specific details.
        </p>

        <Section number="01" title="Information Collected" isMobile={isMobile} isOpen={openSection === 1} onToggle={() => toggle(1)}>
          <p style={{ fontSize: 15, color: tokens.muted2, marginBottom: 16, lineHeight: 1.8 }}>
            We securely capture distinct data points required to execute complex shipping logistics and elevate your interactions across our platforms.
          </p>
          <ul style={{ color: tokens.muted2, fontSize: 15, paddingLeft: 20, lineHeight: 1.8 }}>
             <li style={{ marginBottom: 8 }}><strong>Transactional Identifiers:</strong> Name, billing addresses, and geolocation data necessary for global fulfillment.</li>
             <li style={{ marginBottom: 8 }}><strong>Digital Footprint:</strong> Device telemetry, IP addressing, and navigational pathways utilized entirely for UI/UX optimization.</li>
             <li style={{ marginBottom: 8 }}><strong>Communication Logs:</strong> Support queries and newsletter registration details.</li>
          </ul>
        </Section>

        <Section number="02" title="Data Utilization" isMobile={isMobile} isOpen={openSection === 2} onToggle={() => toggle(2)}>
          <p style={{ fontSize: 15, color: tokens.muted2, marginBottom: 16, lineHeight: 1.8 }}>
            Data serves a singular purpose within the VERA infrastructure: to optimize the luxury streetwear experience. 
            We do not engage in predatory retail tracking. Your data powers:
          </p>
          <ul style={{ color: tokens.muted2, fontSize: 15, paddingLeft: 20, lineHeight: 1.8 }}>
            <li style={{ marginBottom: 8 }}>The precise execution and tracking of your high-end orders across international borders.</li>
            <li style={{ marginBottom: 8 }}>Curated communication regarding highly-anticipated limited drops and restocks.</li>
            <li style={{ marginBottom: 8 }}>The proactive detection of fraudulent attempts against our community infrastructure.</li>
          </ul>
        </Section>

        <Section number="03" title="Encryption & Protection" isMobile={isMobile} isOpen={openSection === 3} onToggle={() => toggle(3)}>
          <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.8 }}>
            Security is paramount. VERA does not actively store unencrypted financial inputs. All payment infrastructures are routed through PCI-DSS compliant payment gateways leveraging military-grade AES-256 encryption. Our internal systems are rigorously audited to prevent unauthorized breaches.
          </p>
        </Section>

        <Section number="04" title="Syndication Protocol" isMobile={isMobile} isOpen={openSection === 4} onToggle={() => toggle(4)}>
          <p style={{ fontSize: 15, color: tokens.muted2, marginBottom: 16, lineHeight: 1.8 }}>
             We unequivocally refuse to sell, rent, or lease your identity to third-party data brokers. Information is only distributed to heavily vetted logistics partners strictly to ensure your pieces arrive safely at your doorstep.
          </p>
          <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.8 }}>
             Should legal mandates require data disclosure, we enforce strict compliance checks prior to releasing any internal records.
          </p>
        </Section>

        <div style={{ borderTop: `1px solid ${tokens.border}`, paddingTop: 40, paddingBottom: 100, textAlign: 'center' }}>
          <p style={{ fontSize: 13, color: tokens.muted2, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Data Eradication Inquiries: <a href="mailto:privacy@vera-apparel.com" style={{ color: tokens.ink, textDecoration: 'none', borderBottom: `1px solid ${tokens.ink}`, paddingBottom: 2 }}>privacy@vera-apparel.com</a>
          </p>
        </div>

      </div>
    </div>
  );
}
