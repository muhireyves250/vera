import React, { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import { tokens, font } from '../../tokens';
import { 
  GlassContainer, 
  ProStyles, 
  ToastContainer,
  ProSectionHeader,
  ProModal,
  ProField,
  Toggle,
  StatusDot
} from '../../components/admin/ProComponents';

const MOCK_CUSTOMERS = [
  { id: 'CUS-1001', name: 'Yves Developer', email: 'yves@vera.store', phone: '+1 555-0198', orders: 12, ltv: 1450.00, segment: 'VIP', status: 'Active', location: 'Los Angeles, CA', score: 98, history: [{action: 'Placed Order VR-1234', date: '2d ago'}, {action: 'Reviewed "Cargo Pants V2"', date: '1w ago'}] },
  { id: 'CUS-1002', name: 'John Doe', email: 'john@example.com', phone: '+1 555-8832', orders: 3, ltv: 320.00, segment: 'Regular', status: 'Active', location: 'New York, NY', score: 65, history: [{action: 'Placed Order VR-4432', date: '1w ago'}] },
  { id: 'CUS-1003', name: 'Sarah Jenkins', email: 'sarah.j@email.com', phone: '+1 555-1221', orders: 1, ltv: 85.00, segment: 'Risk', status: 'Active', location: 'Chicago, IL', score: 22, history: [{action: 'Requested Refund', date: '1m ago'}, {action: 'Placed Order VR-9988', date: '1m ago'}] },
  { id: 'CUS-1004', name: 'Mike Ross', email: 'mross@law.net', phone: '+1 555-5001', orders: 24, ltv: 3100.00, segment: 'VIP', status: 'Suspended', location: 'Seattle, WA', score: 85, history: [{action: 'Account Suspended', date: '5h ago'}, {action: 'Failed Payment', date: '5h ago'}] },
  { id: 'CUS-1005', name: 'Elena Vance', email: 'elena@vance.com', phone: '+1 555-9002', orders: 8, ltv: 560.00, segment: 'Regular', status: 'Active', location: 'City 17', score: 78, history: [{action: 'Placed Order VR-7721', date: '3d ago'}] },
];

export default function AdminCustomersPage() {
  const { searchQuery } = useOutletContext();
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [emailModal, setEmailModal] = useState({ open: false, subject: '', body: '' });

  // UI HELPERS
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const toggleStatus = (id) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' } : c));
    const customer = customers.find(c => c.id === id);
    addToast(`${customer.name} status updated`, 'notice');
  };

  const handleExportCSV = () => {
    setIsExporting(true);
    addToast('Compiling customer manifest...', 'notice');
    
    setTimeout(() => {
        const header = ["ID", "Name", "Email", "Segment", "Status", "LTV", "Orders", "Score"].join(",");
        const rows = customers.map(c => [c.id, c.name, c.email, c.segment, c.status, c.ltv, c.orders, c.score].join(","));
        const csvContent = "data:text/csv;charset=utf-8," + [header, ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `VERA_CUSTOMERS_HUB_${new Date().toISOString().substring(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setIsExporting(false);
        addToast('High-fidelity manifest exported');
    }, 1200);
  };

  const handleSendEmail = () => {
    addToast(`Transmission dispatched to ${selectedCustomer?.email}`, 'success');
    setEmailModal({ open: false, subject: '', body: '' });
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredCustomers.length) {
        setSelectedIds([]);
    } else {
        setSelectedIds(filteredCustomers.map(c => c.id));
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  // FILTER LOGIC
  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
        const matchSearch = c.name.toLowerCase().includes(searchQuery?.toLowerCase() || '') ||
                          c.email.toLowerCase().includes(searchQuery?.toLowerCase() || '');
        const matchTab = activeTab === 'all' || 
                         (activeTab === 'vip' && c.segment === 'VIP') ||
                         (activeTab === 'risk' && c.segment === 'Risk') ||
                         (activeTab === 'suspended' && c.status === 'Suspended');
        return matchSearch && matchTab;
    });
  }, [customers, searchQuery, activeTab]);

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Clients</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>High-fidelity customer intelligence and interaction hub.</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {selectedIds.length > 0 && (
              <div className="fade-in" style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.03)', padding: '8px 16px', borderRadius: 16, border: `1px solid ${tokens.accent}44` }}>
                  <span style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{selectedIds.length} Block Selection</span>
                  <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.1)' }} />
                  <button onClick={() => { setSelectedIds([]); addToast('Bulk selection cleared', 'notice'); }} style={{ background: 'none', border: 'none', color: tokens.muted2, fontSize: 9, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase' }}>Clear</button>
                  <button onClick={handleExportCSV} style={{ background: 'none', border: 'none', color: tokens.ink, fontSize: 9, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase' }}>Bulk Export</button>
              </div>
          )}
          <button 
            onClick={handleExportCSV}
            disabled={isExporting}
            className="save-button-pro"
            style={{ 
              background: isExporting ? tokens.surface3 : tokens.accent, 
              color: tokens.accentText, border: 'none', padding: '10px 24px', 
              borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: isExporting ? 'not-allowed' : 'pointer', 
              textTransform: 'uppercase', letterSpacing: '0.05em',
              transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 8
            }}
          >
            {isExporting ? 'Compiling...' : 'Export Manifest'}
          </button>
        </div>
      </div>

      {/* KPI METRICS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24, flexShrink: 0 }}>
         {[
            { label: 'Total Entities', value: customers.length, icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm14 14v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75', color: tokens.ink },
            { label: 'VIP Capacity', value: `${((customers.filter(c => c.segment === 'VIP').length / customers.length) * 100).toFixed(0)}%`, icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', color: tokens.accent },
            { label: 'At-Risk Factor', value: customers.filter(c => c.segment === 'Risk').length, icon: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', color: '#ef4444' },
            { label: 'Avg Yield (LTV)', value: `$${(customers.reduce((acc, c) => acc + c.ltv, 0) / customers.length).toFixed(0)}`, icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', color: tokens.success }
         ].map((stat, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 8px 0' }}>{stat.label}</p>
                    <p style={{ fontSize: 24, fontWeight: 900, color: tokens.ink, margin: 0, letterSpacing: '-0.03em' }}>{stat.value}</p>
                </div>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={stat.icon}/></svg>
                </div>
            </div>
         ))}
      </div>

      {/* TABS */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['all', 'vip', 'risk', 'suspended'].map(tab => (
           <button 
            key={tab}
            onClick={() => setActiveTab(tab)} 
            style={{ 
              background: 'none', border: 'none', padding: '0 4px 12px 4px', 
              borderBottom: activeTab === tab ? `2px solid ${tokens.accent}` : '2px solid transparent', 
              color: activeTab === tab ? tokens.ink : tokens.muted2, 
              fontSize: 10, fontWeight: 900, textTransform: 'uppercase', 
              letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s ease'
            }}
           >
             {tab === 'vip' ? 'VIP Entities' : tab === 'risk' ? 'At-Risk Signals' : tab === 'all' ? 'Universal Directory' : tab}
           </button>
         ))}
      </div>

      <GlassContainer>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <th style={{ padding: '16px', width: 40 }}>
                            <div 
                                onClick={toggleSelectAll}
                                style={{ width: 16, height: 16, borderRadius: 4, background: selectedIds.length === filteredCustomers.length && filteredCustomers.length > 0 ? tokens.accent : 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.1)`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                            >
                                {selectedIds.length === filteredCustomers.length && filteredCustomers.length > 0 && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>}
                            </div>
                        </th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Protocol Identity</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Geography</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Current Score</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Lifetime Yield</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Demographic</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCustomers.map(customer => (
                        <tr 
                            key={customer.id} 
                            onClick={() => setSelectedCustomer(customer)}
                            className="item-row" 
                            style={{ 
                                borderBottom: `1px solid rgba(255,255,255,0.04)`, 
                                cursor: 'pointer', 
                                transition: 'all 0.2s ease', 
                                opacity: customer.status === 'Suspended' ? 0.6 : 1,
                                background: selectedIds.includes(customer.id) ? 'rgba(255,255,255,0.02)' : 'transparent'
                            }}
                        >
                            <td style={{ padding: '16px' }} onClick={e => e.stopPropagation()}>
                                <div 
                                    onClick={() => toggleSelect(customer.id)}
                                    style={{ width: 16, height: 16, borderRadius: 4, background: selectedIds.includes(customer.id) ? tokens.accent : 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.1)`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                >
                                    {selectedIds.includes(customer.id) && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>}
                                </div>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 10, background: tokens.surface3, border: `1px solid rgba(255,255,255,0.08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: tokens.ink }}>
                                        {customer.name.substring(0,2).toUpperCase()}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{customer.name}</p>
                                        <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{customer.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <p style={{ fontSize: 12, color: tokens.muted2, margin: 0, fontWeight: 600 }}>{customer.location}</p>
                                <p style={{ fontSize: 10, color: tokens.muted, margin: 0 }}>{customer.orders} Interactions</p>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ flex: 1, height: 4, width: 60, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                                        <div style={{ width: `${customer.score}%`, height: '100%', background: customer.score > 80 ? tokens.success : (customer.score < 40 ? '#ef4444' : tokens.accent), borderRadius: 2 }} />
                                    </div>
                                    <span style={{ fontSize: 11, fontWeight: 900, color: tokens.ink }}>{customer.score}</span>
                                </div>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <p style={{ fontSize: 13, color: tokens.ink, fontWeight: 900, margin: 0 }}>${customer.ltv.toFixed(2)}</p>
                            </td>
                            <td style={{ padding: '16px' }}>
                                <span style={{ 
                                    fontSize: 9, fontWeight: 900, 
                                    color: customer.segment === 'VIP' ? tokens.accent : customer.segment === 'Risk' ? '#ef4444' : tokens.muted2, 
                                    background: customer.segment === 'VIP' ? `${tokens.accent}12` : customer.segment === 'Risk' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.05)', 
                                    border: `1px solid ${customer.segment === 'VIP' ? `${tokens.accent}24` : customer.segment === 'Risk' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.1)'}`,
                                    padding: '4px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.05em' 
                                }}>
                                    {customer.segment}
                                </span>
                            </td>
                            <td style={{ padding: '16px', textAlign: 'right' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ fontSize: 10, fontWeight: 900, color: customer.status === 'Active' ? tokens.success : '#ef4444', textTransform: 'uppercase' }}>{customer.status}</span>
                                    <StatusDot status={customer.status === 'Active' ? 'Online' : 'Offline'} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </GlassContainer>

      {/* DETAIL MODAL */}
      <ProModal 
        isOpen={!!selectedCustomer} 
        onClose={() => setSelectedCustomer(null)} 
        title="Intelligence Profile" 
        subtitle="Forensic retail audit and demographic mapping."
        maxWidth={720}
        confirmText="Dispatch Intelligence"
        onConfirm={() => { setEmailModal({ open: true, subject: '', body: '' }); setSelectedCustomer(null); }}
      >
        {selectedCustomer && (
            <div className="fade-in">
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 32 }}>
                    <div style={{ width: 80, height: 80, borderRadius: 24, background: tokens.surface3, border: `2px solid rgba(255,255,255,0.1)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, color: tokens.ink }}>
                        {selectedCustomer.name.substring(0,2).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                            <h2 style={{ fontSize: 24, fontWeight: 900, color: tokens.ink, letterSpacing: '-0.04em', margin: 0 }}>{selectedCustomer.name}</h2>
                            <span style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, background: `${tokens.accent}12`, border: `1px solid ${tokens.accent}24`, padding: '4px 10px', borderRadius: 6, textTransform: 'uppercase' }}>{selectedCustomer.segment} Entity</span>
                        </div>
                        <p style={{ fontSize: 12, color: tokens.muted2, margin: 0 }}>{selectedCustomer.email} • {selectedCustomer.phone}</p>
                        <p style={{ fontSize: 11, color: tokens.muted, margin: '4px 0 0 0' }}>Primary Location: {selectedCustomer.location}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Engagement Score</p>
                        <p style={{ fontSize: 28, fontWeight: 900, color: selectedCustomer.score > 60 ? tokens.success : '#ef4444', margin: 0 }}>{selectedCustomer.score}</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
                    <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 20, padding: 20 }}>
                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Fiscal Yield</p>
                        <p style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, margin: 0 }}>${selectedCustomer.ltv.toFixed(2)}</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 20, padding: 20 }}>
                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Total Orders</p>
                        <p style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, margin: 0 }}>{selectedCustomer.orders}</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 20, padding: 20 }}>
                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Growth Potential</p>
                        <p style={{ fontSize: 20, fontWeight: 900, color: tokens.accent, margin: 0 }}>+12%</p>
                    </div>
                </div>

                <div style={{ marginBottom: 32 }}>
                    <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Operational History</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {selectedCustomer.history.map((h, i) => (
                            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                                <div style={{ width: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: tokens.accent, marginTop: 4 }} />
                                    {i !== selectedCustomer.history.length - 1 && <div style={{ width: 2, height: 24, background: 'rgba(255,255,255,0.05)', marginTop: 4 }} />}
                                </div>
                                <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between' }}>
                                    <p style={{ fontSize: 13, fontWeight: 800, color: tokens.ink, margin: 0 }}>{h.action}</p>
                                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>{h.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0 }}>Identity Authentication</p>
                        <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>Manage enterprise access and security perimeters.</p>
                    </div>
                    <Toggle 
                        active={selectedCustomer.status === 'Active'} 
                        onToggle={() => toggleStatus(selectedCustomer.id)} 
                        label={selectedCustomer.status === 'Active' ? 'Active' : 'Suspended'} 
                    />
                </div>
            </div>
        )}
      </ProModal>

      {/* EMAIL MODAL */}
      <ProModal 
        isOpen={emailModal.open} 
        onClose={() => setEmailModal({ open: false, subject: '', body: '' })} 
        title="Compose Intelligence" 
        subtitle={`To: ${selectedCustomer?.email}`}
        confirmText="Dispatch Data"
        onConfirm={handleSendEmail}
      >
        <ProField label="Transmission Subject">
            <input 
                type="text" 
                className="pro-input" 
                placeholder="e.g. VIP Protocol Review" 
                value={emailModal.subject} 
                onChange={e => setEmailModal({...emailModal, subject: e.target.value})} 
            />
        </ProField>
        <ProField label="Message Manifest">
            <textarea 
                className="pro-input" 
                rows={6} 
                style={{ resize: 'none' }}
                placeholder="Compose high-fidelity communication..." 
                value={emailModal.body} 
                onChange={e => setEmailModal({...emailModal, body: e.target.value})} 
            />
        </ProField>
      </ProModal>

      <style>{`
        .item-row:hover { background: rgba(255,255,255,0.015) !important; filter: brightness(1.1); }
        .pro-input { background: rgba(255,255,255,0.02) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: 12px !important; padding: 12px 16px !important; color: ${tokens.ink} !important; font-family: ${font} !important; font-size: 13px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; }
        .pro-input:focus { border-color: ${tokens.accent} !important; box-shadow: 0 0 0 1px ${tokens.accent}22 !important; }
      `}</style>
    </div>
  );
}
