import React, { useState, useEffect, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import jsPDF from 'jspdf';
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

const STATUS_OPTIONS = ['Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'];

const TimelineNode = ({ active, label, date, isLast }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', flex: 1 }}>
        <div style={{ 
            width: 14, height: 14, borderRadius: '50%', 
            background: active ? tokens.success : tokens.surface3, 
            border: `3px solid ${active ? `${tokens.success}44` : 'rgba(255,255,255,0.05)'}`, 
            zIndex: 2, position: 'relative', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: active ? `0 0 15px ${tokens.success}44` : 'none'
        }} />
        {!isLast && (
            <div style={{ 
                position: 'absolute', top: 7, left: '50%', right: '-50%', height: 2, 
                background: active ? `linear-gradient(90deg, ${tokens.success}, ${tokens.surface3})` : tokens.surface3, 
                opacity: 0.3, zIndex: 1, transition: 'all 0.3s ease' 
            }} />
        )}
        <p style={{ margin: '12px 0 2px 0', fontSize: 9, fontWeight: 900, color: active ? tokens.ink : tokens.muted2, textTransform: 'uppercase', textAlign: 'center', letterSpacing: '0.05em' }}>{label}</p>
        <p style={{ margin: 0, fontSize: 8, color: tokens.muted2, fontWeight: 600 }}>{active ? date : 'Pending'}</p>
    </div>
);

export default function OrdersAdminPage({ orders, setOrders }) {
  const { searchQuery } = useOutletContext();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingInfo, setTrackingInfo] = useState({ carrier: 'UPS', number: '' });
  const [activeTab, setActiveTab] = useState('orders');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterDate, setFilterDate] = useState('All Time');
  const [isExporting, setIsExporting] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [activeSegment, setActiveSegment] = useState('manifest'); // manifest, logistics, security, fiscal

  const [abandonedCarts, setAbandonedCarts] = useState([
     { id: 'AC-101', customer: 'john@example.com', items: '2 units', total: '$230.00', time: '2 hours ago', status: 'Pending', strength: 'High' },
     { id: 'AC-102', customer: 'maria@example.com', items: '1 unit', total: '$145.00', time: '5 hours ago', status: 'Pending', strength: 'Medium' },
     { id: 'AC-103', customer: 'alex@example.com', items: 'Cargo Pants V2', total: '$120.00', time: 'Yesterday', status: 'Recovered', strength: 'Recovered' },
  ]);

  // UI HELPERS
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const openOrderModal = (order) => {
    setSelectedOrder(order);
    setActiveSegment('manifest');
    setTrackingInfo({ carrier: order.tracking?.carrier || 'UPS', number: order.tracking?.number || '' });
  };

  // Mock live incoming orders
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        const id = `VR-${Math.floor(100000 + Math.random() * 900000)}`;
        setOrders(prev => [{
          id,
          item: 'Infinite Verse Hoodie',
          price: `$${(Math.random() * 200 + 50).toFixed(2)}`,
          status: 'Processing',
          date: 'Just Now',
          isNew: true,
          risk: Math.random() > 0.92 ? 'High' : (Math.random() > 0.8 ? 'Medium' : 'Low'),
          customer: 'New Entity'
        }, ...prev]);
        setTimeout(() => setOrders(p => p.map(o => ({...o, isNew: false}))), 3000);
      }
    }, 8000);
    return () => clearInterval(interval);
  }, [setOrders]);

  const handleRecover = (id) => {
     setAbandonedCarts(prev => prev.map(c => c.id === id ? { ...c, status: 'Recovered' } : c));
     addToast('Precision recovery transmission dispatched', 'success');
  };

  const updateStatus = (id, newStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    if (selectedOrder && selectedOrder.id === id) {
       setSelectedOrder(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleSaveFulfillment = () => {
    setOrders(prev => prev.map(o => o.id === selectedOrder.id ? { ...o, status: 'Shipped', tracking: trackingInfo } : o));
    setSelectedOrder(prev => ({ ...prev, status: 'Shipped', tracking: trackingInfo }));
    addToast('Global logistics manifest synchronised');
  };

  const handleRefund = () => {
    updateStatus(selectedOrder.id, 'Refunded');
    addToast('Fiscal refund protocol executed', 'notice');
  };

  const downloadInvoice = () => {
    setIsExporting(true);
    addToast('Generating encrypted invoice manifest...', 'notice');
    
    setTimeout(() => {
        const doc = new jsPDF();
        doc.setFont("helvetica", "bold"); doc.setFontSize(24); doc.text("VERA", 20, 30);
        doc.setFontSize(10); doc.setFont("helvetica", "normal");
        doc.text("ADMINISTRATIVE INVOICE", 170, 30, { align: "right" });
        doc.text(`Protocol: ${selectedOrder.id}`, 170, 36, { align: "right" });
        doc.text(`Date: ${selectedOrder.date}`, 170, 42, { align: "right" });
        doc.line(20, 50, 190, 50);
        doc.setFontSize(12); doc.setFont("helvetica", "bold"); doc.text("Recipient Identity:", 20, 65);
        doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.text(selectedOrder.customer || "Yves Developer", 20, 72); doc.text("yves@vera.store", 20, 78);
        doc.line(20, 90, 190, 90);
        doc.setFont("helvetica", "bold"); doc.text("Asset", 20, 100); doc.text("Valuation", 170, 100);
        doc.setFont("helvetica", "normal"); doc.text(selectedOrder.item, 20, 110); doc.text(selectedOrder.price, 170, 110);
        doc.line(20, 120, 190, 120);
        doc.setFont("helvetica", "bold"); doc.text("Fiscal Total:", 130, 130); doc.text(selectedOrder.price, 170, 130);
        doc.save(`VERA_INVOICE_${selectedOrder.id}.pdf`);
        setIsExporting(false);
        addToast('Invoice transfixed and downloaded');
    }, 1200);
  };

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
        const matchSearch = o.id.toLowerCase().includes(searchQuery?.toLowerCase() || '') || 
                          o.item.toLowerCase().includes(searchQuery?.toLowerCase() || '');
        const matchStatus = filterStatus === 'All' || o.status === filterStatus;
        const matchDate = filterDate === 'All Time' || (filterDate === 'Today' && (o.date === 'Just Now' || o.date.includes('Today')));
        return matchSearch && matchStatus && matchDate;
    });
  }, [orders, searchQuery, filterStatus, filterDate]);

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Fulfillment</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>Operational logistics pipeline and global retail throughput.</p>
        </div>
        
        <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ position: 'relative' }}>
                <select 
                    value={filterDate} 
                    onChange={e => setFilterDate(e.target.value)}
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 16px', color: tokens.ink, fontFamily: font, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', outline: 'none', appearance: 'none', cursor: 'pointer', paddingRight: 32 }}
                >
                    <option value="All Time">All Time</option>
                    <option value="Today">Today Only</option>
                </select>
                <svg style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={tokens.muted2} strokeWidth="3"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
            <div style={{ position: 'relative' }}>
                <select 
                    value={filterStatus} 
                    onChange={e => setFilterStatus(e.target.value)}
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 16px', color: tokens.ink, fontFamily: font, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', outline: 'none', appearance: 'none', cursor: 'pointer', paddingRight: 32 }}
                >
                    <option value="All">All Pipeline</option>
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <svg style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={tokens.muted2} strokeWidth="3"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
        </div>
      </div>

      {/* OPERATIONAL PULSE */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24, flexShrink: 0 }}>
         {[
            { label: 'Daily Throughput', value: filteredOrders.length, icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', color: tokens.ink },
            { label: 'Active Pipeline', value: orders.filter(o => o.status === 'Processing' || o.status === 'Shipped').length, icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3', color: tokens.accent },
            { label: 'Recovery Rate', value: '42%', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', color: tokens.success },
            { label: 'Avg Order Value', value: '$184', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', color: tokens.ink }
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
         <button onClick={() => setActiveTab('orders')} style={{ background: 'none', border: 'none', padding: '0 4px 12px 4px', borderBottom: activeTab === 'orders' ? `2px solid ${tokens.accent}` : '2px solid transparent', color: activeTab === 'orders' ? tokens.ink : tokens.muted2, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s ease' }}>Operational Pipeline</button>
         <button onClick={() => setActiveTab('abandoned')} style={{ background: 'none', border: 'none', padding: '0 4px 12px 4px', borderBottom: activeTab === 'abandoned' ? `2px solid ${tokens.accent}` : '2px solid transparent', color: activeTab === 'abandoned' ? tokens.ink : tokens.muted2, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 8 }}>
            Precision Recoveries
            <span style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '2px 6px', borderRadius: 4, fontSize: 9 }}>{abandonedCarts.filter(c => c.status === 'Pending').length}</span>
         </button>
      </div>

      <GlassContainer>
        {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Order Protocol</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Identity</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Forensic Signal</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Fiscal Amount</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Pipeline Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => {
                            const risk = order.risk || 'Low';
                            return (
                                <tr 
                                    key={order.id} 
                                    onClick={() => openOrderModal(order)}
                                    className={`item-row ${order.isNew ? 'flash-enter' : ''}`} 
                                    style={{ 
                                        borderBottom: `1px solid rgba(255,255,255,0.04)`, 
                                        cursor: 'pointer', 
                                        transition: 'all 0.2s ease', 
                                        background: order.isNew ? 'rgba(52, 211, 153, 0.05)' : 'transparent'
                                    }}
                                >
                                    <td style={{ padding: '16px' }}>
                                        <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                                            {order.id}
                                            {order.isNew && <StatusDot status="Online" />}
                                        </p>
                                        <p style={{ fontSize: 11, color: tokens.muted2, margin: 0, fontWeight: 700 }}>{order.item}</p>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <p style={{ fontSize: 13, fontWeight: 700, color: tokens.ink, margin: 0 }}>{order.customer || 'Yves Developer'}</p>
                                        <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>yves@vera.store</p>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span style={{ 
                                                fontSize: 9, fontWeight: 900, 
                                                color: risk === 'High' ? '#ef4444' : (risk === 'Medium' ? tokens.accent : tokens.success),
                                                background: risk === 'High' ? 'rgba(239, 68, 68, 0.1)' : (risk === 'Medium' ? `${tokens.accent}12` : `${tokens.success}12`),
                                                padding: '4px 8px', borderRadius: 4, textTransform: 'uppercase'
                                            }}>{risk} Risk Signal</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <p style={{ fontSize: 13, color: tokens.ink, fontWeight: 900, margin: 0 }}>{order.price}</p>
                                    </td>
                                    <td style={{ padding: '16px', textAlign: 'right' }}>
                                        <span style={{ 
                                            background: order.status === 'Shipped' || order.status === 'Delivered' ? `${tokens.success}12` : (order.status === 'Refunded' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.05)'),
                                            color: order.status === 'Shipped' || order.status === 'Delivered' ? tokens.success : (order.status === 'Refunded' ? '#ef4444' : tokens.accent),
                                            padding: '4px 12px', borderRadius: 20, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em'
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        )}

        {activeTab === 'abandoned' && (
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Entity Profile</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Manifest Lost</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Recovery Signal</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Recency</th>
                            <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Operational Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {abandonedCarts.map(cart => (
                            <tr key={cart.id} className="item-row" style={{ borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
                                <td style={{ padding: '16px' }}>
                                    <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{cart.customer}</p>
                                    <p style={{ fontSize: 10, color: tokens.muted2, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hub: {cart.id}</p>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <p style={{ fontSize: 12, color: tokens.ink, fontWeight: 800, margin: 0 }}>{cart.items}</p>
                                    <p style={{ fontSize: 11, color: tokens.muted2, fontWeight: 900, margin: 0 }}>{cart.total}</p>
                                </td>
                                <td style={{ padding: '16px' }}>
                                   <span style={{ 
                                        fontSize: 9, fontWeight: 900, 
                                        color: cart.strength === 'High' ? tokens.success : (cart.strength === 'Medium' ? tokens.accent : '#ef4444'),
                                        background: cart.strength === 'High' ? `${tokens.success}12` : (cart.strength === 'Medium' ? `${tokens.accent}12` : 'rgba(239, 68, 68, 0.1)'),
                                        padding: '4px 10px', borderRadius: 20, textTransform: 'uppercase'
                                    }}>{cart.strength} Density</span>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <p style={{ fontSize: 12, color: tokens.muted2, margin: 0, fontWeight: 600 }}>{cart.time}</p>
                                </td>
                                <td style={{ padding: '16px', textAlign: 'right' }}>
                                    {cart.status === 'Pending' ? (
                                        <button onClick={() => handleRecover(cart.id)} className="save-button-pro" style={{ padding: '8px 16px', borderRadius: 10, fontSize: 10, cursor: 'pointer' }}>
                                            Dispatch Recovery
                                        </button>
                                    ) : (
                                        <span style={{ fontSize: 10, fontWeight: 900, color: tokens.success, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Transmission Active ✓</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </GlassContainer>

      {/* ORDER MODAL */}
      <ProModal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title="Fulfillment Signal"
        subtitle={`Synchronised Protocol Hub: ${selectedOrder?.id}`}
        maxWidth={840}
        confirmText={activeSegment === 'logistics' ? "Push Manifest" : "Acknowledge"}
        onConfirm={() => activeSegment === 'logistics' ? handleSaveFulfillment() : setSelectedOrder(null)}
      >
        {selectedOrder && (
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 40 }}>
                {/* IN-MODAL HUB TABS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderRight: '1px solid rgba(255,255,255,0.04)', paddingRight: 20 }}>
                    {[
                        { id: 'manifest', label: 'Unit Manifest', icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' },
                        { id: 'logistics', label: 'Logistics Hub', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
                        { id: 'security', label: 'Forensic Intel', icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14h-2v-6h2zm0-8h-2V7h2z' },
                        { id: 'fiscal', label: 'Fiscal Hub', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' }
                    ].map(sec => (
                        <button 
                            key={sec.id}
                            onClick={() => setActiveSegment(sec.id)}
                            style={{ 
                                background: activeSegment === sec.id ? 'rgba(255,255,255,0.05)' : 'transparent', 
                                border: 'none', padding: '12px 16px', borderRadius: 12,
                                display: 'flex', alignItems: 'center', gap: 12,
                                cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                            }}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={activeSegment === sec.id ? tokens.accent : tokens.muted2} strokeWidth="2.5"><path d={sec.icon}/></svg>
                            <span style={{ fontSize: 11, fontWeight: 900, color: activeSegment === sec.id ? tokens.ink : tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{sec.label}</span>
                        </button>
                    ))}
                </div>

                {/* SEGMENT CONTENT */}
                <div className="fade-in">
                    {activeSegment === 'manifest' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            <ProSectionHeader title="Unit Manifest" subtitle="Authenticated retail pieces in this protocol." />
                            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.04)', padding: 20 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                                        <div style={{ width: 60, height: 80, background: tokens.surface3, borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                                            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(255,255,255,0.02), transparent)' }} />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0' }}>{selectedOrder.item}</p>
                                            <p style={{ fontSize: 11, color: tokens.accent, fontWeight: 900, margin: '0 0 8px 0', textTransform: 'uppercase' }}>Protocol: VR-ENTITY-88</p>
                                            <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>Qty: 1 • Size: Standard • Color: Identity Black</p>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: 18, fontWeight: 900, color: tokens.ink, margin: 0 }}>{selectedOrder.price}</p>
                                        <p style={{ fontSize: 10, color: tokens.success, fontWeight: 900, margin: 0, textTransform: 'uppercase' }}>Authenticated</p>
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                                <div style={{ background: 'rgba(255,255,255,0.015)', padding: 16, borderRadius: 16, border: '1px solid rgba(255,255,255,0.04)' }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Weight Audit</p>
                                    <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: 0 }}>0.85 kg</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.015)', padding: 16, borderRadius: 16, border: '1px solid rgba(255,255,255,0.04)' }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Packaging</p>
                                    <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: 0 }}>Eco-Hub V2</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.015)', padding: 16, borderRadius: 16, border: '1px solid rgba(255,255,255,0.04)' }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 4 }}>Insurance</p>
                                    <p style={{ fontSize: 13, fontWeight: 900, color: tokens.success, margin: 0 }}>Active</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSegment === 'logistics' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            <ProSectionHeader title="Logistics Hub" subtitle="Dispatch synchronisation and pipeline tracking." />
                            <div style={{ background: 'rgba(255,255,255,0.015)', border: `1px solid rgba(255,255,255,0.04)`, padding: '32px 40px', borderRadius: 24, display: 'flex', justifyContent: 'space-between' }}>
                                <TimelineNode active={true} label="Incoming" date={selectedOrder.date} />
                                <TimelineNode active={['Processing', 'Shipped', 'Delivered'].includes(selectedOrder.status)} label="Clearing" date="--:--" />
                                <TimelineNode active={['Shipped', 'Delivered'].includes(selectedOrder.status)} label="Logistics" date="--:--" />
                                <TimelineNode active={selectedOrder.status === 'Delivered'} label="Arrived" date="--:--" isLast={true} />
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                <ProField label="Preferred Carrier">
                                    <select 
                                        value={trackingInfo.carrier} 
                                        className="pro-input"
                                        disabled={selectedOrder.status !== 'Processing'}
                                        onChange={e => setTrackingInfo({...trackingInfo, carrier: e.target.value})} 
                                    >
                                        <option value="UPS">UPS Express Hub</option>
                                        <option value="FedEx">FedEx Prime Logistics</option>
                                        <option value="DHL">DHL Global Express</option>
                                    </select>
                                </ProField>
                                <ProField label="Dispatch Protocol ID">
                                    <input 
                                        type="text" 
                                        className="pro-input"
                                        placeholder="Enter Tracking ID..." 
                                        value={trackingInfo.number} 
                                        disabled={selectedOrder.status !== 'Processing'}
                                        onChange={e => setTrackingInfo({...trackingInfo, number: e.target.value})} 
                                    />
                                </ProField>
                            </div>
                            
                            {selectedOrder.status === 'Shipped' && (
                                <div style={{ background: `${tokens.success}12`, border: `1px solid ${tokens.success}24`, padding: 20, borderRadius: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.success, textTransform: 'uppercase', marginBottom: 4 }}>Active Transit Flow</p>
                                        <p style={{ fontSize: 16, fontWeight: 900, color: tokens.ink, margin: 0 }}>{selectedOrder.tracking?.number}</p>
                                    </div>
                                    <StatusDot status="Online" />
                                </div>
                            )}
                        </div>
                    )}

                    {activeSegment === 'security' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            <ProSectionHeader title="Forensic Intel" subtitle="Identity verification and anomaly detection." />
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: 24, borderRadius: 20, border: '1px solid rgba(255,255,255,0.04)' }}>
                                <p style={{ fontSize: 11, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 12 }}>Recipient Entity</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                    <div style={{ width: 48, height: 48, borderRadius: 14, background: tokens.surface3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 900, color: tokens.ink }}>
                                        {(selectedOrder.customer || "YD").substring(0,2).toUpperCase()}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 16, fontWeight: 900, color: tokens.ink, margin: 0 }}>{selectedOrder.customer || 'Yves Developer'}</p>
                                        <p style={{ fontSize: 12, color: tokens.accent, fontWeight: 600, margin: 0 }}>yves@vera.store</p>
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div style={{ background: 'rgba(255,255,255,0.015)', padding: 20, borderRadius: 20, border: '1px solid rgba(255,255,255,0.04)' }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 8 }}>Risk Analysis</p>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                                        <p style={{ fontSize: 24, fontWeight: 900, color: tokens.success, margin: 0 }}>0.04</p>
                                        <p style={{ fontSize: 11, fontWeight: 900, color: tokens.success, textTransform: 'uppercase', margin: 0 }}>Low Signal</p>
                                    </div>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.015)', padding: 20, borderRadius: 20, border: '1px solid rgba(255,255,255,0.04)' }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', marginBottom: 8 }}>Geographic IP</p>
                                    <p style={{ fontSize: 16, fontWeight: 900, color: tokens.ink, margin: 0 }}>192.168.1.104</p>
                                    <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>Los Angeles, US</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSegment === 'fiscal' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            <ProSectionHeader title="Fiscal Hub" subtitle="Financial manifest and security voiding." />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: 24, borderRadius: 20, border: '1px solid rgba(255,255,255,0.04)', display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    <p style={{ fontSize: 11, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Ledger Summary</p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                                        <span style={{ color: tokens.muted2 }}>Asset Value</span>
                                        <span style={{ color: tokens.ink, fontWeight: 800 }}>{selectedOrder.price}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                                        <span style={{ color: tokens.muted2 }}>Express Dispatch</span>
                                        <span style={{ color: tokens.ink, fontWeight: 800 }}>$15.00</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 900, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                        <span style={{ color: tokens.ink }}>Protocol Total</span>
                                        <span style={{ color: tokens.accent }}>{selectedOrder.price}</span>
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    <button 
                                        onClick={downloadInvoice}
                                        disabled={isExporting}
                                        className="save-button-pro" 
                                        style={{ height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>
                                        {isExporting ? 'Generating Manifest...' : 'Fiscal Manifest PDF'}
                                    </button>
                                    {selectedOrder.status !== 'Refunded' && (
                                        <button 
                                            onClick={handleRefund}
                                            style={{ height: 50, background: 'rgba(239, 68, 68, 0.05)', border: '1px dashed #ef4444', color: '#ef4444', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s', opacity: 0.8 }}
                                        >
                                            Security Void (Refund)
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        )}
      </ProModal>

      <style>{`
        @keyframes flashRow { 0%, 100% { background: transparent; } 50% { background: rgba(52, 211, 153, 0.05); } }
        .flash-enter { animation: flashRow 3s cubic-bezier(0.19, 1, 0.22, 1); }
        .item-row:hover { background: rgba(255,255,255,0.015) !important; filter: brightness(1.1); }
        .spin-icon { animation: spin 2s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .pro-input { background: rgba(255,255,255,0.02) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: 12px !important; padding: 12px 16px !important; color: ${tokens.ink} !important; font-family: ${font} !important; font-size: 13px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; transition: all 0.2s; }
        .pro-input:focus { border-color: ${tokens.accent} !important; box-shadow: 0 0 0 1px ${tokens.accent}22 !important; }
        .pro-input:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>
    </div>
  );
}
