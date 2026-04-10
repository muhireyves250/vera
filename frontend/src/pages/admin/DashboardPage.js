import React, { useState, useEffect } from 'react';
import { tokens, font } from '../../tokens';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const mockData = {
  '7d': [
    { name: 'Mon', revenue: 1200 }, { name: 'Tue', revenue: 2100 }, { name: 'Wed', revenue: 1500 },
    { name: 'Thu', revenue: 3400 }, { name: 'Fri', revenue: 2800 }, { name: 'Sat', revenue: 4200 }, { name: 'Sun', revenue: 3800 }
  ],
  '30d': [
    { name: 'Wk1', revenue: 8400 }, { name: 'Wk2', revenue: 10200 }, { name: 'Wk3', revenue: 9800 }, { name: 'Wk4', revenue: 13720 }
  ],
  '90d': [
    { name: 'Jan', revenue: 32000 }, { name: 'Feb', revenue: 28500 }, { name: 'Mar', revenue: 42120 }
  ],
  'ytd': [
    { name: 'Q1', revenue: 102620 }, { name: 'Q2', revenue: 0 }, { name: 'Q3', revenue: 0 }, { name: 'Q4', revenue: 0 }
  ]
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'rgba(20,20,25,0.95)', border: `1px solid ${tokens.border}`, borderRadius: 12, padding: '12px 16px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}>
        <p style={{ margin: '0 0 4px 0', fontSize: 10, fontWeight: 800, color: tokens.muted2, textTransform: 'uppercase' }}>{label}</p>
        <p style={{ margin: 0, fontSize: 16, fontWeight: 900, color: tokens.ink }}>${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage({ orders }) {
  const [timeframe, setTimeframe] = useState('30d');
  const [chartData, setChartData] = useState(mockData['30d']);
  const [liveRevenue, setLiveRevenue] = useState(42120.00);
  const [liveOrders, setLiveOrders] = useState(142);
  const [pulse, setPulse] = useState(false);

  useEffect(() => { setChartData(mockData[timeframe]); }, [timeframe]);

  // Simulate real-time sales
  useEffect(() => {
    const interval = setInterval(() => {
      // 10% chance to mock a sale every 3 seconds
      if (Math.random() > 0.9) {
        setLiveRevenue(prev => prev + (Math.floor(Math.random() * 80) + 40));
        setLiveOrders(prev => prev + 1);
        setPulse(true);
        setTimeout(() => setPulse(false), 500);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Total Revenue', value: `$${liveRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`, trend: '+14%', pulse: pulse },
    { label: 'Orders (Active)', value: liveOrders.toString(), trend: '+5%', pulse: pulse },
    { label: 'Conversion Rate', value: '3.8%', trend: '+0.6%' },
    { label: 'Avg Order Value', value: `$${(liveRevenue / liveOrders).toFixed(2)}`, trend: '+2%' },
  ];

  const topSellers = [
    { name: 'Vera Core Tee 01', sales: 45, revenue: '$3,825.00', trend: '+12%' },
    { name: 'Infinite Verse Hoodie', sales: 28, revenue: '$4,060.00', trend: '+5%' },
    { name: 'Cargo Pants V2', sales: 16, revenue: '$1,920.00', trend: '-2%' },
    { name: 'Arch Logo Cap', sales: 11, revenue: '$495.00', trend: '+18%' }
  ];

  return (
    <div className="dashboard-container" style={{ animation: 'fadeIn 0.4s cubic-bezier(0.19, 1, 0.22, 1)', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseDot { 0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.4); } 70% { box-shadow: 0 0 0 6px rgba(52, 211, 153, 0); } 100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); } }
        @keyframes fillBar { from { max-width: 0; } to { max-width: 100%; } }
        @keyframes valueFlash { 0% { color: #34D399; transform: scale(1.05); } 100% { color: ${tokens.ink}; transform: scale(1); } }
        
        .stat-card { transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); cursor: default; }
        .stat-card:hover { 
          transform: translateY(-4px); 
          box-shadow: 0 16px 40px -8px rgba(0,0,0,0.6) !important; 
          border-color: rgba(255,255,255,0.15) !important; 
          background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%) !important;
        }
        
        .drop-row { transition: all 0.2s ease; cursor: default; }
        .drop-row:hover { background: rgba(255,255,255,0.04) !important; }
        
        .gradient-text {
          background: linear-gradient(180deg, #FFFFFF 0%, #A0A0A0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .flash-active { animation: valueFlash 0.5s ease; }
      `}</style>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexShrink: 0, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, margin: 0, letterSpacing: '-0.04em', lineHeight: 1 }}>Metrics</h1>
            <div style={{ padding: '3px 6px', background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.2)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: tokens.success, animation: 'pulseDot 2s infinite' }} />
              <span style={{ fontSize: 8, fontWeight: 900, color: tokens.success, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Live</span>
            </div>
          </div>
          <p style={{ color: tokens.muted2, fontSize: 11, fontWeight: 500, margin: 0 }}>System performance overview.</p>
        </div>
        
        <div style={{ display: 'flex', gap: 8 }}>
          <select value={timeframe} onChange={e => setTimeframe(e.target.value)} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '8px 12px', color: tokens.ink, fontFamily: font, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', outline: 'none', cursor: 'pointer' }}>
             <option style={{ background: tokens.bg }} value="7d">7 Days</option>
             <option style={{ background: tokens.bg }} value="30d">30 Days</option>
             <option style={{ background: tokens.bg }} value="90d">90 Days</option>
             <option style={{ background: tokens.bg }} value="ytd">YTD</option>
          </select>
          <button 
             style={{ background: tokens.surface3, color: tokens.ink, border: `1px solid ${tokens.border}`, padding: '6px 12px', borderRadius: 10, fontSize: 10, fontWeight: 800, cursor: 'pointer', fontFamily: font, transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Export
          </button>
        </div>
      </div>

      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%)', 
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        borderRadius: 24, border: `1px solid rgba(255,255,255,0.08)`, 
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0,
        padding: 24,
        overflowY: 'auto'
      }} className="no-scrollbar">

        {/* Main Analytics Card */}
        <div style={{ 
          display: 'flex', gap: 32, marginBottom: 24, flexShrink: 0,
          background: 'rgba(255,255,255,0.02)', 
          borderRadius: 20, padding: 24, border: `1px solid rgba(255,255,255,0.04)`, 
          position: 'relative', overflow: 'hidden',
          flexWrap: 'wrap'
        }}>
          {/* Revenue Growth Section */}
          <div style={{ flex: '2 1 300px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <p style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 2 }}>Revenue Growth</p>
                <h3 className={`gradient-text ${pulse ? 'flash-active' : ''}`} style={{ fontSize: 22, fontWeight: 900, margin: 0, display: 'inline-block' }}>
                  ${liveRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                 <span style={{ width: 8, height: 2, background: 'rgba(255,255,255,0.15)', display: 'inline-block' }} />
                 <span style={{ fontSize: 9, color: tokens.muted2, fontWeight: 800, textTransform: 'uppercase' }}>Current Period</span>
              </div>
            </div>
            <div style={{ width: '100%', height: 120 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={tokens.accent} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={tokens.accent} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                  <Area type="monotone" dataKey="revenue" stroke={tokens.accent} strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" animationDuration={1000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: 1, background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 100%)' }} />

          {/* Category Sales Section */}
          <div style={{ flex: '1 1 180px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <p style={{ fontSize: 9, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', letterSpacing: '0.2em', margin: 0 }}>Category Sales</p>
              <span style={{ fontSize: 8, color: tokens.success, fontWeight: 800, background: 'rgba(52,211,153,0.1)', padding: '2px 5px', borderRadius: 4 }}>+8.2%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1, justifyContent: 'center' }}>
              {[
                { label: 'T-Shirts', value: 45, color: tokens.accent },
                { label: 'Hoodies', value: 28, color: '#60A5FA' },
                { label: 'Bottoms', value: 16, color: tokens.success },
                { label: 'Access.', value: 11, color: '#A78BFA' }
              ].map((cat) => (
                <div key={cat.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 50, fontSize: 10, fontWeight: 700, color: tokens.muted2, whiteSpace: 'nowrap' }}>{cat.label}</div>
                  <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ width: `${cat.value}%`, height: '100%', background: cat.color, borderRadius: 4, animation: 'fillBar 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards' }} />
                  </div>
                  <div style={{ width: 24, fontSize: 10, color: tokens.ink, fontWeight: 900, textAlign: 'right' }}>{cat.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 24, flexShrink: 0 }}>
          {stats.map(s => (
            <div key={s.label} className="stat-card" style={{ 
              background: 'rgba(255,255,255,0.02)', 
              borderRadius: 14, padding: '12px 16px', border: `1px solid rgba(255,255,255,0.04)`
            }}>
              <p style={{ color: tokens.muted2, fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>{s.label}</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span className={s.pulse ? 'flash-active' : ''} style={{ fontSize: 18, fontWeight: 900, color: tokens.ink, display: 'inline-block' }}>{s.value}</span>
                <span style={{ fontSize: 9, fontWeight: 900, color: s.trend.startsWith('+') ? tokens.success : tokens.accent }}>{s.trend}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tables Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, marginBottom: 8 }}>
           
           {/* Top Selling Items */}
           <div style={{ 
              background: 'rgba(255,255,255,0.02)', 
              borderRadius: 20, border: `1px solid rgba(255,255,255,0.04)`, 
              display: 'flex', flexDirection: 'column', minHeight: 240
           }}>
              <div style={{ padding: '16px 20px', borderBottom: `1px solid rgba(255,255,255,0.04)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                 <h2 style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Top Sellers</h2>
              </div>
              <div className="no-scrollbar" style={{ overflowY: 'auto', flex: 1 }}>
                  {topSellers.map(item => (
                    <div key={item.name} className="drop-row" style={{ padding: '12px 16px', borderBottom: `1px solid rgba(255,255,255,0.04)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <div>
                          <p style={{ fontSize: 12, fontWeight: 800, color: tokens.ink, margin: 0 }}>{item.name}</p>
                          <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>{item.sales} sold</p>
                       </div>
                       <div style={{ textAlign: 'right' }}>
                          <p style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0 }}>{item.revenue}</p>
                          <p style={{ fontSize: 9, fontWeight: 900, color: item.trend.startsWith('+') ? tokens.success : tokens.accent, margin: 0 }}>{item.trend}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* Recent Orders Overview */}
           <div style={{ 
              background: 'rgba(255,255,255,0.02)', 
              borderRadius: 20, border: `1px solid rgba(255,255,255,0.04)`, 
              display: 'flex', flexDirection: 'column', minHeight: 240
           }}>
              <div style={{ padding: '16px 20px', borderBottom: `1px solid rgba(255,255,255,0.04)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                 <h2 style={{ fontSize: 12, fontWeight: 900, color: tokens.ink, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Drops</h2>
                 <button style={{ background: 'none', border: 'none', color: tokens.accent, fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer' }}>View All</button>
              </div>
              <div className="no-scrollbar" style={{ overflowX: 'auto', overflowY: 'auto', flex: 1 }}>
                 <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 400 }}>
                 <thead>
                    <tr style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.02) 0%, transparent 100%)' }}>
                       <th style={{ padding: '12px 20px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Order</th>
                       <th style={{ padding: '12px 20px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Status</th>
                       <th style={{ padding: '12px 20px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Amount</th>
                    </tr>
                 </thead>
                 <tbody>
                    {orders.slice(0, 5).map(order => (
                       <tr key={order.id} className="drop-row" style={{ borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
                       <td style={{ padding: '16px 20px' }}>
                          <p style={{ fontSize: 12, fontWeight: 800, color: tokens.ink, margin: 0 }}>{order.id}</p>
                          <p style={{ fontSize: 10, color: tokens.muted, margin: 0 }}>{order.date}</p>
                       </td>
                       <td style={{ padding: '16px 20px' }}>
                          <span style={{ 
                             padding: '4px 10px', borderRadius: 4, fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em',
                             background: order.status === 'Shipped' ? tokens.greenBg : tokens.accentMuted,
                             color: order.status === 'Shipped' ? tokens.success : tokens.accent,
                             border: `1px solid ${order.status === 'Shipped' ? tokens.success + '44' : tokens.accent + '44'}`
                          }}>
                             {order.status}
                          </span>
                       </td>
                       <td style={{ padding: '16px 20px', fontSize: 12, fontWeight: 900, color: tokens.ink, textAlign: 'right' }}>{order.price}</td>
                       </tr>
                    ))}
                 </tbody>
                 </table>
              </div>
           </div>
           
        </div>
      </div>

    </div>
  );
}
