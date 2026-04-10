import React, { useState } from 'react';
import { tokens } from '../tokens';
import { GlassContainer, ToastContainer, ProModal, ProField } from '../components/admin/ProComponents';

const SupportRow = ({ label, description, isMobile }) => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    gap: 16, 
    padding: '12px 16px', 
    background: 'rgba(255,255,255,0.02)',
    borderRadius: 12,
    border: `1px solid ${tokens.border}`,
    marginBottom: 8,
    cursor: 'pointer'
  }}>
    <div style={{ flex: 1 }}>
       <h4 style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, marginBottom: 2 }}>{label}</h4>
       <p style={{ fontSize: 11, color: tokens.muted, fontWeight: 500 }}>{description}</p>
    </div>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={tokens.muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
  </div>
);

const TicketRow = ({ ticket, onResolve }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div style={{ 
      padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.01)', 
      border: `1px solid ${tokens.border}`, marginBottom: 8, transition: 'all 0.2s',
      cursor: 'pointer'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => setExpanded(!expanded)}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <p style={{ fontSize: 11, fontWeight: 800, color: tokens.ink, margin: 0 }}>{ticket.subject}</p>
            {ticket.priority && (
              <span style={{ fontSize: 8, fontWeight: 900, color: ticket.priority === 'Critical' ? '#f87171' : tokens.accent, textTransform: 'uppercase' }}>
                [{ticket.priority}]
              </span>
            )}
          </div>
          <p style={{ fontSize: 9, color: tokens.muted, fontWeight: 500, margin: 0 }}>{ticket.date}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ 
            fontSize: 8, fontWeight: 900, color: ticket.status === 'Active' ? tokens.accent : tokens.muted, 
            textTransform: 'uppercase', letterSpacing: '0.05em', padding: '2px 8px', 
            borderRadius: 4, background: ticket.status === 'Active' ? 'rgba(196,168,90,0.1)' : 'rgba(255,255,255,0.05)' 
          }}>{ticket.status}</span>
          <svg style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: '0.2s' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={tokens.muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </div>
      
      {expanded && (
         <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px dashed rgba(255,255,255,0.08)` }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: 12, borderRadius: 8, marginBottom: 12 }}>
               <p style={{ fontSize: 10, fontWeight: 900, color: tokens.muted, marginBottom: 4, textTransform: 'uppercase' }}>System Agent</p>
               <p style={{ fontSize: 12, color: tokens.ink, margin: 0 }}>We are currently reviewing your inquiry. A specialist will follow up shortly.</p>
            </div>
            {ticket.status === 'Active' && (
              <button 
                onClick={(e) => { e.stopPropagation(); onResolve(ticket.id); }}
                style={{ background: 'none', border: `1px solid ${tokens.border}`, color: tokens.muted, padding: '6px 12px', borderRadius: 6, fontSize: 9, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}
              >Mark as Resolved</button>
            )}
         </div>
      )}
    </div>
  );
};

const AddTicketModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ subject: '', priority: 'Standard' });

  return (
    <ProModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="New Service Request" 
      subtitle="Open a new inquiry with our concierge."
      onConfirm={() => { onSave(formData); onClose(); }}
      confirmText="Create Ticket"
    >
        <ProField label="Priority Level">
           <select className="pro-select" value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
               <option value="Standard">Standard</option>
               <option value="High">High</option>
               <option value="Critical">Critical</option>
           </select>
        </ProField>
        <ProField label="Subject / Inquiry">
           <textarea 
             className="pro-input"
             value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}
             placeholder="e.g. Authentication of Core Drop 01 Piece"
             style={{ height: 80, resize: 'none' }}
           />
        </ProField>
    </ProModal>
  );
};

export default function SupportPage({ tickets = [], onAddTicket, isMobile, onNavigate }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [toasts, setToasts] = useState([]);
  
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAdd = (data) => {
    onAddTicket(data);
    addToast('Service ticket created and assigned', 'success');
  };

  const handleResolve = (id) => {
     addToast(`Ticket #${id} marked as resolved`, 'notice');
  };

  return (
    <GlassContainer>
      <ToastContainer toasts={toasts} />
      <AddTicketModal isOpen={showAddForm} onClose={() => setShowAddForm(false)} onSave={handleAdd} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexShrink: 0 }}>
         <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.02em' }}>Service Hub</h2>
            <p style={{ color: tokens.muted2, fontSize: 12, margin: 0 }}>Collector assistance and service history.</p>
         </div>
         <button 
           onClick={() => setShowAddForm(true)}
           style={{ background: 'none', border: `1px solid ${tokens.accent}`, color: tokens.accent, padding: '10px 20px', borderRadius: 10, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer' }}
         >New Ticket</button>
      </div>

      <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 24, marginBottom: 32 }}>
           <div>
              <h3 style={{ fontSize: 9, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, borderBottom: `1px solid rgba(220, 180, 120, 0.2)`, paddingBottom: 4 }}>Recent Tickets</h3>
              {tickets.length === 0 ? (
                 <p style={{ fontSize: 11, color: tokens.muted, fontStyle: 'italic', margin: 0 }}>No active service history.</p>
              ) : (
                tickets.map(t => (
                  <TicketRow key={t.id} ticket={t} onResolve={handleResolve} />
                ))
              )}
           </div>
           
           <div>
              <h3 style={{ fontSize: 9, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, borderBottom: `1px solid rgba(220, 180, 120, 0.2)`, paddingBottom: 4 }}>Common Issues</h3>
              <SupportRow label="Where is my order?" description="Track your recent collection deliveries." />
              <SupportRow label="Returns & Exchanges" description="Process a return for a VERA piece." />
              <SupportRow label="Sizing Guide" description="Find the perfect fit for Core Drops." />
           </div>
        </div>

        <div style={{ marginBottom: 32 }}>
           <h3 style={{ fontSize: 9, fontWeight: 800, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, borderBottom: `1px solid rgba(220, 180, 120, 0.2)`, paddingBottom: 4 }}>Priority Contact</h3>
           <div style={{ 
              padding: 40, borderRadius: 24, background: '#fff', color: '#121214', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
           }}>
              <h4 style={{ fontSize: 20, fontWeight: 900, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '-0.02em' }}>Live Concierge</h4>
              <p style={{ fontSize: 13, fontWeight: 700, opacity: 0.8, marginBottom: 20 }}>Diamond Elite priority connection is active.</p>
              <button 
                onClick={() => addToast("Initializing secure Live Chat session...", "notice")}
                style={{ 
                background: '#121214', color: '#fff', border: 'none', padding: '14px 48px', borderRadius: 14, 
                fontSize: 12, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', letterSpacing: '0.05em'
              }}>Connect Now</button>
           </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, paddingBottom: 24 }}>
           <p style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', margin: 0 }}>help@vera.store</p>
           <p style={{ fontSize: 10, fontWeight: 800, color: tokens.muted, textTransform: 'uppercase', margin: 0 }}>@vera_pieces</p>
        </div>
      </div>
    </GlassContainer>
  );
}
