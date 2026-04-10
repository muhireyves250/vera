import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { tokens, font } from '../../tokens';
import { 
  ProStyles, 
  GlassContainer, 
  ProSectionHeader, 
  ToastContainer 
} from '../../components/admin/ProComponents';

const MOCK_TICKETS = [
  { id: 'TKT-892', customer: 'John Doe', email: 'john@example.com', subject: 'Exchange Size M for L', status: 'Open', time: '10m ago', orderId: 'ORD-5432', history: [
    { sender: 'Customer', text: 'Hi, I received my hoodie but it is too small. Can I exchange for a Large?', time: 'Today, 10:42 AM' }
  ]},
  { id: 'TKT-891', customer: 'Yves Developer', email: 'yves@vera.store', subject: 'Where is my order?', status: 'Action Needed', time: '2h ago', orderId: 'ORD-9876', history: [
    { sender: 'Customer', text: 'Tracking hasn\'t updated in 3 days. What is the status of my shipment?', time: 'Today, 8:15 AM' }
  ]},
  { id: 'TKT-890', customer: 'Sarah Jenkins', email: 'sarah.j@email.com', subject: 'Return Request', status: 'Closed', time: '1d ago', orderId: 'ORD-1111', history: [
    { sender: 'Customer', text: 'I want to return the t-shirt, it has a defect.', time: 'Yesterday, 1:00 PM' },
    { sender: 'Support', text: 'We apologize. A return shipping label has been sent to your email.', time: 'Yesterday, 2:30 PM' }
  ]}
];

export default function AdminSupportPage() {
  const { searchQuery } = useOutletContext();
  const [tickets, setTickets] = useState(MOCK_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState(MOCK_TICKETS[0].id);
  const [replyText, setReplyText] = useState('');
  const [toasts, setToasts] = useState([]);

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const filteredTickets = tickets.filter(t => 
    t.customer.toLowerCase().includes(searchQuery?.toLowerCase() || '') ||
    t.subject.toLowerCase().includes(searchQuery?.toLowerCase() || '') ||
    t.id.toLowerCase().includes(searchQuery?.toLowerCase() || '')
  );

  const handleReply = () => {
    if (!replyText.trim()) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { sender: 'Support', text: replyText.trim(), time: `Today, ${timeStr}` };
    setTickets(prev => prev.map(t =>
      t.id === selectedTicketId
        ? { ...t, history: [...t.history, newMsg], status: t.status === 'Closed' ? 'Open' : t.status }
        : t
    ));
    addToast('Transmission delivered to customer protocol', 'success');
    setReplyText('');
  };

  const handleCloseTicket = () => {
    if (!selectedTicket) return;
    if (selectedTicket.status === 'Closed') {
      addToast(`Ticket ${selectedTicket.id} is already closed`, 'notice');
      return;
    }
    setTickets(prev => prev.map(t =>
      t.id === selectedTicketId ? { ...t, status: 'Closed' } : t
    ));
    addToast(`Ticket ${selectedTicket.id} marked as resolved`, 'success');
  };

  const handleMarkUnread = () => {
    if (!selectedTicket) return;
    const newStatus = selectedTicket.status === 'Closed' ? 'Open' : 'Action Needed';
    setTickets(prev => prev.map(t =>
      t.id === selectedTicketId ? { ...t, status: newStatus } : t
    ));
    addToast(`Ticket ${selectedTicket.id} flagged as ${newStatus}`, 'notice');
  };

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
           <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
              <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, margin: 0, letterSpacing: '-0.04em' }}>Support</h1>
              <span style={{ background: '#EF4444', color: '#fff', fontSize: 10, fontWeight: 900, padding: '2px 8px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>2 Priority</span>
           </div>
           <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>Omnichannel customer interaction and resolution center.</p>
        </div>
      </div>

      {/* SPLIT PANE WORKSPACE */}
      <GlassContainer style={{ padding: 0, display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
        
        {/* Left Pane - List */}
        <div className="no-scrollbar" style={{ width: 320, borderRight: '1px solid rgba(255,255,255,0.08)', overflowY: 'auto', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.1)' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
             <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Inbound Tickets</p>
          </div>
          {filteredTickets.map((ticket, idx) => {
             const isActive = selectedTicketId === ticket.id;
             return (
               <div key={ticket.id} onClick={() => setSelectedTicketId(ticket.id)} style={{ 
                  padding: '24px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer',
                  background: isActive ? 'rgba(255,255,255,0.04)' : 'transparent',
                  borderLeft: `3px solid ${isActive ? tokens.accent : 'transparent'}`,
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
               }} className="ticket-row-pro">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                     <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0 }}>{ticket.customer}</p>
                     <p style={{ fontSize: 10, color: tokens.muted2, margin: 0, fontWeight: 600 }}>{ticket.time}</p>
                  </div>
                  <p style={{ fontSize: 11, fontWeight: 800, color: tokens.ink, margin: '0 0 8px 0', lineHeight: 1.4 }}>{ticket.subject}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <p style={{ fontSize: 10, color: tokens.muted2, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '65%', fontWeight: 500 }}>
                        {ticket.history[ticket.history.length - 1].text}
                     </p>
                     <span style={{ 
                        fontSize: 9, fontWeight: 900, textTransform: 'uppercase', padding: '3px 8px', borderRadius: 6, letterSpacing: '0.02em',
                        background: ticket.status === 'Closed' ? 'rgba(255,255,255,0.05)' : (ticket.status === 'Action Needed' ? 'rgba(239, 68, 68, 0.12)' : 'rgba(52, 211, 153, 0.12)'),
                        color: ticket.status === 'Closed' ? tokens.muted2 : (ticket.status === 'Action Needed' ? '#EF4444' : tokens.success),
                        border: `1px solid ${ticket.status === 'Closed' ? 'rgba(255,255,255,0.1)' : (ticket.status === 'Action Needed' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(52, 211, 153, 0.2)')}`
                     }}>{ticket.status}</span>
                  </div>
               </div>
             )
          })}
        </div>

        {/* Right Pane - Chat/Thread */}
        {selectedTicket ? (
           <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, background: 'rgba(255,255,255,0.01)' }}>
              
              {/* Thread Header */}
              <div style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)' }}>
                 <div>
                    <h2 style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, margin: '0 0 6px 0', letterSpacing: '-0.03em' }}>{selectedTicket.subject}</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: tokens.success }}></div>
                          <span style={{ fontSize: 11, color: tokens.ink, fontWeight: 800 }}>{selectedTicket.customer}</span>
                       </div>
                       <span style={{ width: 1, height: 10, background: 'rgba(255,255,255,0.1)' }}></span>
                       <span style={{ fontSize: 11, color: tokens.muted2, fontWeight: 600 }}>{selectedTicket.email}</span>
                       <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></span>
                       <span style={{ fontSize: 11, color: tokens.accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{selectedTicket.orderId}</span>
                    </div>
                 </div>
                 <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={handleMarkUnread} className="item-action" style={{ padding: '8px 16px', borderRadius: 12, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', border: '1px solid rgba(255,255,255,0.08)' }}>Mark Unread</button>
                    <button onClick={handleCloseTicket} style={{ background: tokens.surface3, color: tokens.ink, border: '1px solid rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: 12, fontSize: 10, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em', transition: 'all 0.2s' }}>Close Resolution</button>
                 </div>
              </div>

              {/* Thread Messages */}
              <div className="no-scrollbar" style={{ flex: 1, padding: '24px 32px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
                 {selectedTicket.history.map((msg, idx) => {
                    const isSupport = msg.sender === 'Support';
                    return (
                       <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: isSupport ? 'flex-end' : 'flex-start' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                             <span style={{ fontSize: 10, fontWeight: 900, color: isSupport ? tokens.accent : tokens.ink, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{msg.sender === 'Support' ? 'Agent Console' : 'External Client'}</span>
                             <span style={{ fontSize: 10, color: tokens.muted2, fontWeight: 500 }}>{msg.time}</span>
                          </div>
                          <div style={{ 
                             maxWidth: '80%', padding: '16px 20px', borderRadius: 20,
                             background: isSupport ? 'rgba(196,168,90,0.08)' : 'rgba(255,255,255,0.03)',
                             border: `1px solid ${isSupport ? tokens.accent + '33' : 'rgba(255,255,255,0.08)'}`,
                             color: tokens.ink, fontSize: 14, lineHeight: 1.6,
                             boxShadow: isSupport ? `0 10px 30px -10px ${tokens.accent}22` : 'none'
                          }}>
                             {msg.text}
                          </div>
                       </div>
                    )
                 })}
              </div>

              {/* Reply Box */}
              <div style={{ padding: '16px 32px', borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.15)', flexShrink: 0 }}>
                 <div style={{ position: 'relative' }}>
                    <textarea 
                        value={replyText} onChange={e => setReplyText(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleReply(); }}
                        placeholder="Type standard response... (Ctrl+Enter to send)" 
                        className="pro-input"
                        style={{ 
                           minHeight: 80, resize: 'none', padding: 16, fontSize: 14, borderRadius: 16
                        }} 
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                        <div style={{ display: 'flex', gap: 16 }}>
                           <button className="item-action" style={{ padding: 4 }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg></button>
                           <button className="item-action" style={{ padding: 4 }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></button>
                        </div>
                        <button 
                           onClick={handleReply}
                           disabled={!replyText} 
                           className="save-button-pro"
                           style={{ 
                              background: replyText ? tokens.accent : tokens.surface3, 
                              color: replyText ? tokens.accentText : tokens.muted2, 
                              border: 'none', padding: '12px 32px', borderRadius: 12, 
                              fontSize: 11, fontWeight: 900, cursor: replyText ? 'pointer' : 'not-allowed', 
                              textTransform: 'uppercase', letterSpacing: '0.05em', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
                           }}
                        >
                           Deliver Transmission
                        </button>
                    </div>
                 </div>
              </div>
           </div>
        ) : (
           <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: tokens.muted2, gap: 24 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
              </div>
              <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>No active selection</p>
                  <p style={{ fontSize: 12, color: tokens.muted2, fontWeight: 500 }}>Select a communication thread to initiate resolution.</p>
              </div>
           </div>
        )}

      </GlassContainer>
      
      <style>{`
         .ticket-row-pro:hover {
            background: rgba(255,255,255,0.03) !important;
         }
      `}</style>
    </div>
  );
}
