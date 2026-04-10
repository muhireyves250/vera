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

export default function TermsPage({ isMobile }) {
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
            Legal Documentation — L/02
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
            Terms of <span style={{ color: tokens.accent }}>Use</span>
          </h1>
          <p style={{ color: tokens.muted, fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Effective Date: March 2026
          </p>
        </div>
      </div>

      {/* Structured Content Area */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px', paddingTop: 40 }}>
        
        <p style={{ fontSize: 18, color: tokens.muted2, lineHeight: 1.8, marginBottom: 40, fontWeight: 500, maxWidth: 800 }}>
          Welcome to the VERA digital infrastructure. Accessing our platforms constitutes agreement to the following legal frameworks.
          Select a section to expand details.
        </p>

        <Section number="01" title="Protocol Adoption" isMobile={isMobile} isOpen={openSection === 1} onToggle={() => toggle(1)}>
           <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.8 }}>
             By viewing, exploring, or engaging in commerce upon this platform, you legally bind yourself to these Terms. VERA maintains the sovereign authority to amend these conditions perpetually, effective immediately upon distribution across our systems.
           </p>
        </Section>

        <Section number="02" title="Inventory Availability" isMobile={isMobile} isOpen={openSection === 2} onToggle={() => toggle(2)}>
          <p style={{ fontSize: 15, color: tokens.muted2, marginBottom: 16, lineHeight: 1.8 }}>
            All VERA capsules and core lines are intensely curated and subjected to uncompromising scarcity protocols. 
          </p>
          <ul style={{ color: tokens.muted2, fontSize: 15, paddingLeft: 20, lineHeight: 1.8 }}>
            <li style={{ marginBottom: 8 }}>We retain total control over production halting and inventory elimination.</li>
            <li style={{ marginBottom: 8 }}>Price volatility exists; prices are subject to global shifts without notification.</li>
            <li style={{ marginBottom: 8 }}>Under severe system faults or bot interference, VERA holds the right to terminate any transaction irrespective of payment status.</li>
          </ul>
        </Section>

        <Section number="03" title="Drop Operations" isMobile={isMobile} isOpen={openSection === 3} onToggle={() => toggle(3)}>
          <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.8 }}>
            Our infrastructure executes high-demand limited "Drops" alongside Pre-Order systems. Acquiring such items often necessitates extended manufacturing cycles. All timeline estimates provided to consumers are speculative and subjected to the realities of luxury garment manufacturing and international transit.
          </p>
        </Section>

        <Section number="04" title="Digital Property" isMobile={isMobile} isOpen={openSection === 4} onToggle={() => toggle(4)}>
          <p style={{ fontSize: 15, color: tokens.muted2, marginBottom: 16, lineHeight: 1.8 }}>
             The VERA intellectual infrastructure including silhouettes, brandmarks, tonal identities, and digital composites are fortified under global copyright jurisdiction. 
          </p>
          <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.8 }}>
             Counterfeiting, unsanctioned asset scraping, or unauthorized replication of our design philosophy triggers immediate corporate and legal response measures.
          </p>
        </Section>

        <Section number="05" title="Returns Framework" isMobile={isMobile} isOpen={openSection === 5} onToggle={() => toggle(5)}>
          <p style={{ fontSize: 15, color: tokens.muted2, marginBottom: 16, lineHeight: 1.8 }}>
            Given the hyper-limited nature of VERA drops, the standard return policy is inherently restrictive. Returns are strictly constrained to pre-transit structural faults. 
          </p>
          <p style={{ fontSize: 15, color: tokens.muted2, lineHeight: 1.8 }}>
            It is the sole responsibility of the consumer to cross-reference our architectural sizing metrics prior to execution. Any sanctioned return requires the absolute integrity of original packaging, unbroken tags, and zero physical wear.
          </p>
        </Section>

        <div style={{ borderTop: `1px solid ${tokens.border}`, paddingTop: 40, paddingBottom: 100, textAlign: 'center' }}>
          <p style={{ fontSize: 13, color: tokens.muted2, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Corporate Legal Inquiries: <a href="mailto:legal@vera-apparel.com" style={{ color: tokens.ink, textDecoration: 'none', borderBottom: `1px solid ${tokens.ink}`, paddingBottom: 2 }}>legal@vera-apparel.com</a>
          </p>
        </div>

      </div>
    </div>
  );
}
