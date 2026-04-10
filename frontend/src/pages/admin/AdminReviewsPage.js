import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { tokens, font } from '../../tokens';
import { 
  ProStyles, 
  GlassContainer, 
  ToastContainer 
} from '../../components/admin/ProComponents';

const MOCK_REVIEWS = [
  { id: '1029', author: 'David M.', product: 'Vera Core Tee 01', rating: 5, status: 'Pending', date: '2026-03-31', body: 'The heavyweight cotton feels incredibly premium. I love the subtle scripture reference on the hem. Fits true to size.' },
  { id: '1028', author: 'Sarah J.', product: 'Infinite Verse Hoodie', rating: 5, status: 'Approved', date: '2026-03-30', body: 'Wore this right out of the package and got 3 compliments the same day! The drop shoulder fit is perfect.' },
  { id: '1027', author: 'Alex B.', product: 'Cargo Pants V2', rating: 2, status: 'Hidden', date: '2026-03-29', body: 'The fit was a bit too baggy for my taste. Stitching could be better near the pockets.' },
  { id: '1026', author: 'Marcus T.', product: 'Arch Logo Cap', rating: 4, status: 'Approved', date: '2026-03-28', body: 'Absolutely love the design and the mission behind the brand. It has a slightly oversized fit, so size down if you want it regular.' },
];

function Stars({ rating }) {
  return <span style={{ color: tokens.accent, fontSize: 13, letterSpacing: '2px' }}>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>;
}

export default function AdminReviewsPage() {
  const { searchQuery } = useOutletContext();
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [filter, setFilter] = useState('All');
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const filteredReviews = reviews.filter(rev => {
     const matchesSearch = rev.product.toLowerCase().includes(searchQuery?.toLowerCase() || '') || rev.author.toLowerCase().includes(searchQuery?.toLowerCase() || '');
     const matchesStatus = filter === 'All' || rev.status === filter;
     return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id, newStatus) => {
     setReviews(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
     addToast(`Review ${id} status updated to ${newStatus}`, 'success');
  };

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap', gap: 16, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Reviews Management</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>Moderate customer sentiment and product feedback.</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
           <select 
             value={filter} 
             onChange={e => setFilter(e.target.value)} 
             className="pro-select"
             style={{ width: 180, padding: '10px 16px', fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}
           >
             <option value="All">All Reviews</option>
             <option value="Pending">Pending Audit</option>
             <option value="Approved">Publicly Approved</option>
             <option value="Hidden">System Hidden</option>
           </select>
        </div>
      </div>

      <GlassContainer style={{ padding: 0 }}>
        <div className="no-scrollbar" style={{ overflowX: 'auto', flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 900 }}>
            <thead style={{ position: 'sticky', top: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(20px)', zIndex: 10 }}>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <th style={{ padding: '20px 32px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', width: 300 }}>Context & Author</th>
                <th style={{ padding: '20px 32px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Transmission Content</th>
                <th style={{ padding: '20px 32px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', width: 120 }}>Protocol</th>
                <th style={{ padding: '20px 32px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', width: 220, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReviews.map(rev => (
                <tr key={rev.id} style={{ borderBottom: `1px solid rgba(255,255,255,0.04)`, transition: 'background 0.2s' }} className="review-row-pro">
                   <td style={{ padding: '24px 32px', verticalAlign: 'top' }}>
                      <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 6px 0', letterSpacing: '-0.01em' }}>{rev.product}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                         <div style={{ width: 20, height: 20, borderRadius: 6, background: tokens.surface3, border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 900, color: tokens.ink }}>{rev.author[0]}</div>
                         <p style={{ fontSize: 12, color: tokens.muted2, margin: 0, fontWeight: 600 }}>{rev.author}</p>
                      </div>
                   </td>
                   <td style={{ padding: '24px 32px', verticalAlign: 'top' }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                         <Stars rating={rev.rating} />
                         <span style={{ fontSize: 10, color: tokens.muted2, fontWeight: 500, background: 'rgba(255,255,255,0.03)', padding: '2px 8px', borderRadius: 4 }}>{rev.date}</span>
                      </div>
                      <p style={{ fontSize: 14, color: tokens.ink, lineHeight: 1.6, margin: 0, maxWidth: 500, fontWeight: 500 }}>"{rev.body}"</p>
                   </td>
                   <td style={{ padding: '24px 32px', verticalAlign: 'top' }}>
                      <span style={{ 
                         padding: '4px 10px', borderRadius: 6, fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em',
                         background: rev.status === 'Approved' ? 'rgba(52, 211, 153, 0.1)' : (rev.status === 'Hidden' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(196, 168, 90, 0.1)'),
                         color: rev.status === 'Approved' ? tokens.success : (rev.status === 'Hidden' ? '#ef4444' : tokens.accent),
                         border: `1px solid ${rev.status === 'Approved' ? 'rgba(52, 211, 153, 0.2)' : (rev.status === 'Hidden' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(196, 168, 90, 0.2)')}`
                      }}>
                         {rev.status}
                      </span>
                   </td>
                   <td style={{ padding: '24px 32px', verticalAlign: 'top', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                         {rev.status !== 'Approved' && (
                            <button onClick={() => handleStatusChange(rev.id, 'Approved')} className="save-button-pro" style={{ background: 'rgba(52, 211, 153, 0.1)', color: tokens.success, border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', letterSpacing: '0.05em' }}>Authorize</button>
                         )}
                         {rev.status !== 'Hidden' && (
                            <button onClick={() => handleStatusChange(rev.id, 'Hidden')} className="item-action" style={{ background: 'rgba(239, 68, 68, 0.05)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.1)', borderRadius: 8, padding: '8px 16px', fontSize: 10, fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer', letterSpacing: '0.05em' }}>Terminate</button>
                         )}
                      </div>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassContainer>
      <style>{`
        .review-row-pro:hover {
            background: rgba(255,255,255,0.02) !important;
        }
      `}</style>
    </div>
  );
}
