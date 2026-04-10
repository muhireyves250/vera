import React, { useState, useEffect, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, CartesianGrid, LineChart, Line
} from 'recharts';
import { tokens, font } from '../../tokens';
import { 
  GlassContainer, 
  ProStyles, 
  ToastContainer,
  ProSectionHeader
} from '../../components/admin/ProComponents';

const MOCK_REVENUE = [
  { name: 'Jan', rev: 4200, rev2: 3800, cost: 2400 },
  { name: 'Feb', rev: 3100, rev2: 2900, cost: 1398 },
  { name: 'Mar', rev: 9800, rev2: 8500, cost: 2000 },
  { name: 'Apr', rev: 4100, rev2: 3900, cost: 2780 },
  { name: 'May', rev: 4900, rev2: 3200, cost: 1890 },
  { name: 'Jun', rev: 3800, rev2: 4500, cost: 2390 },
  { name: 'Jul', rev: 12000, rev2: 12500, cost: 3490 },
];

const MOCK_CATEGORIES = [
  { name: 'Tees', value: 400 },
  { name: 'Hoodies', value: 300 },
  { name: 'Headwear', value: 250 },
  { name: 'Accessories', value: 200 },
];

const MOCK_CLV = [
  { segment: 'New', value: 45, density: 20 },
  { segment: 'Returning', value: 120, density: 40 },
  { segment: 'VIP', value: 350, density: 25 },
  { segment: 'Whale', value: 890, density: 15 },
];

export default function AdminReportsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeframe, setTimeframe] = useState('YTD');
  const [exporting, setExporting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toasts, setToasts] = useState([]);
  
  // LIVE PULSE STATE
  const [liveRevenue, setLiveRevenue] = useState(41308.20);
  const [liveOrders, setLiveOrders] = useState(289);
  const [chartData, setChartData] = useState(MOCK_REVENUE);

  // EFFECTS
  useEffect(() => {
    // Initial tab load simulation
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [activeTab, timeframe]);

  useEffect(() => {
    // Live Pulse Simulation
    const interval = setInterval(() => {
        if (Math.random() > 0.7) {
            const increment = parseFloat((Math.random() * 50 + 10).toFixed(2));
            setLiveRevenue(prev => prev + increment);
            setLiveOrders(prev => prev + 1);
            
            // Add slight "bloom" to last chart node
            setChartData(prev => {
                const newData = [...prev];
                const last = newData[newData.length - 1];
                newData[newData.length - 1] = { ...last, rev: last.rev + (increment / 10) };
                return newData;
            });
        }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleExport = () => {
    setExporting(true);
    addToast('Generating enterprise CSV report...', 'notice');
    
    setTimeout(() => {
        // REAL CSV EXPORT LOGIC
        const headers = ['Month', 'Gross Revenue', 'Operating Costs', 'Last Year Rev'];
        const rows = chartData.map(d => `${d.name},${d.rev},${d.cost},${d.rev2}`);
        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `vera_intelligence_${timeframe}_${new Date().toLocaleDateString()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setExporting(false);
        addToast('Intelligence report synchronised successfully');
    }, 1500);
  };

  const COLORS = [tokens.accent, tokens.success, tokens.brand, tokens.muted2];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'rgba(10,10,12,0.95)', border: `1px solid rgba(255,255,255,0.1)`, padding: 12, borderRadius: 12, backdropFilter: 'blur(10px)', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}>
          <p style={{ color: tokens.muted2, fontSize: 10, margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 900 }}>{label}</p>
          {payload.map((entry, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }} />
              <p style={{ color: tokens.ink, fontSize: 13, margin: 0, fontWeight: 800 }}>
                {entry.name}: <span style={{ color: entry.color }}>${entry.value.toLocaleString()}</span>
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const KPICard = ({ title, value, subtext, trend, icon }) => (
    <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 20, padding: 24, flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
            </div>
            {trend && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: trend.startsWith('+') ? `${tokens.success}12` : `${tokens.destructive}12`, padding: '4px 8px', borderRadius: 6 }}>
                    <span style={{ fontSize: 10, color: trend.startsWith('+') ? tokens.success : tokens.destructive, fontWeight: 900 }}>{trend}</span>
                </div>
            )}
        </div>
        <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px 0' }}>{title}</p>
        <p style={{ fontSize: 24, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0', letterSpacing: '-0.02em' }}>{value}</p>
        <p style={{ fontSize: 10, color: tokens.muted2, margin: 0, fontWeight: 500 }}>{subtext}</p>
    </div>
  );

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Intelligence</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>Deep-dive analytics and enterprise reporting hub.</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative' }}>
             <select 
                value={timeframe} 
                onChange={e => setTimeframe(e.target.value)}
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 16px', color: tokens.ink, fontFamily: font, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', outline: 'none', appearance: 'none', cursor: 'pointer', paddingRight: 32 }}
             >
                <option value="7D">Last 7 Days</option>
                <option value="30D">Last 30 Days</option>
                <option value="YTD">Year to Date (YTD)</option>
             </select>
             <svg style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={tokens.muted2} strokeWidth="3"><polyline points="6 9 12 15 18 9"/></svg>
          </div>

          <button 
            onClick={handleExport}
            disabled={exporting}
            className="save-button-pro"
            style={{ 
              background: exporting ? tokens.surface3 : tokens.accent, 
              color: tokens.accentText, border: 'none', padding: '10px 24px', 
              borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: exporting ? 'not-allowed' : 'pointer', 
              fontFamily: font, textTransform: 'uppercase', letterSpacing: '0.05em',
              transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 8
            }}
          >
            {exporting ? (
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="spin-icon"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            )}
            {exporting ? 'Generatng...' : 'Export CSV'}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['overview', 'revenue', 'customers', 'inventory'].map(tab => (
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
             {tab}
           </button>
         ))}
      </div>

      <GlassContainer>
         {isLoading ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
                <div style={{ textAlign: 'center' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="2.5" className="spin-icon" style={{ marginBottom: 16 }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                    <p style={{ fontSize: 10, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Crunching intelligence data...</p>
                </div>
            </div>
         ) : (
            <>
            {activeTab === 'overview' && (
                <div className="fade-in">
                   <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
                      <KPICard 
                        title="Revenue (Session)" 
                        value={`$${liveRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} 
                        subtext={`Live updates enabled for ${timeframe}`} 
                        trend="+12.5%" 
                        icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={tokens.success} strokeWidth="2.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>}
                      />
                      <KPICard 
                        title="Active Orders" 
                        value={liveOrders} 
                        subtext="Fulfillment required" 
                        trend="+3.2%" 
                        icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={tokens.accent} strokeWidth="2.5"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>}
                      />
                      <KPICard 
                        title="Avg Order Val" 
                        value="$142.50" 
                        subtext="Per-cart average" 
                        trend="-1.4%" 
                        icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={tokens.brand} strokeWidth="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>}
                      />
                   </div>
    
                   <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                      <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                         <ProSectionHeader title="Performance Projection" subtitle={`${timeframe} Gross revenue vs Operating costs`} />
                         <div style={{ height: 380, width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                               <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                  <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={tokens.accent} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={tokens.accent} stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={tokens.destructive} stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor={tokens.destructive} stopOpacity={0}/>
                                    </linearGradient>
                                  </defs>
                                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                  <XAxis dataKey="name" stroke="none" tick={{ fill: tokens.muted2, fontSize: 10, fontWeight: 800 }} dy={10} />
                                  <YAxis stroke="none" tick={{ fill: tokens.muted2, fontSize: 10, fontWeight: 800 }} tickFormatter={(v) => `$${v/1000}k`} />
                                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
                                  <Area type="monotone" dataKey="rev" name="Gross Revenue" stroke={tokens.accent} strokeWidth={3} fill="url(#colorRev)" />
                                  <Area type="monotone" dataKey="cost" name="COGS" stroke={tokens.destructive} strokeWidth={2} fill="url(#costGrad)" />
                               </AreaChart>
                            </ResponsiveContainer>
                         </div>
                      </div>
    
                      <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                         <ProSectionHeader title="Segments" subtitle="Category distribution" />
                         <div style={{ height: 300, width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                               <PieChart>
                                  <Pie data={MOCK_CATEGORIES} innerRadius={55} outerRadius={75} paddingAngle={2} dataKey="value">
                                     {MOCK_CATEGORIES.map((e, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="rgba(0,0,0,0.2)" />)}
                                  </Pie>
                                  <Tooltip content={<CustomTooltip />} />
                               </PieChart>
                            </ResponsiveContainer>
                         </div>
                         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
                            {MOCK_CATEGORIES.map((e, i) => (
                               <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                                  <span style={{ fontSize: 10, fontWeight: 700, color: tokens.muted2 }}>{e.name}</span>
                               </div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             )}
    
             {activeTab === 'revenue' && (
                <div className="fade-in">
                    <ProSectionHeader title="Revenue Insights" subtitle={`Deep-dive into fiscal performance for ${timeframe}.`} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
                        <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                            <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', marginBottom: 24 }}>Channel Conversion</h3>
                            <div style={{ height: 320 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                        <XAxis dataKey="name" stroke="none" tick={{ fill: tokens.muted2, fontSize: 10, fontWeight: 800 }} dy={10} />
                                        <Bar dataKey="rev" fill={tokens.accent} radius={[4, 4, 0, 0]} />
                                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                            <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', marginBottom: 24 }}>Year-over-Year Growth</h3>
                            <div style={{ height: 320 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                        <XAxis dataKey="name" stroke="none" tick={{ fill: tokens.muted2, fontSize: 10, fontWeight: 800 }} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Line type="monotone" dataKey="rev" name="Current Year" stroke={tokens.accent} strokeWidth={3} dot={{ fill: tokens.accent, r: 4 }} />
                                        <Line type="monotone" dataKey="rev2" name="Prior Year" stroke={tokens.brand} strokeWidth={2} strokeDasharray="5 5" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
             )}
    
             {activeTab === 'customers' && (
                <div className="fade-in">
                    <ProSectionHeader title="Audience Intelligence" subtitle="Segmentation and retention analysis." />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                        <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                            <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', marginBottom: 24 }}>Lifetime Value (CLV)</h3>
                            <div style={{ height: 400 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={MOCK_CLV}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                        <XAxis dataKey="segment" stroke="none" tick={{ fill: tokens.muted2, fontSize: 10, fontWeight: 800 }} />
                                        <YAxis stroke="none" tick={{ fill: tokens.muted2, fontSize: 10, fontWeight: 800 }} />
                                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                                        <Bar dataKey="value" fill={tokens.brand} radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                            <h3 style={{ fontSize: 11, fontWeight: 900, color: tokens.ink, textTransform: 'uppercase', marginBottom: 24 }}>Density distribution</h3>
                            <div style={{ height: 400 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={MOCK_CLV} dataKey="density" nameKey="segment" innerRadius={60} outerRadius={90}>
                                            {MOCK_CLV.map((e, i) => <Cell key={i} fill={[tokens.accent, tokens.success, tokens.brand, tokens.muted2][i]} />)}
                                        </Pie>
                                        <Tooltip content={<CustomTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
             )}
    
             {activeTab === 'inventory' && (
                <div className="fade-in">
                    <ProSectionHeader title="Inventory Health" subtitle="Stock turnover and logistics efficiency." />
                    <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: 32 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
                            {[
                                { label: 'Stock Turnover', val: '4.2x', desc: 'Annualized average' },
                                { label: 'Out of Stock Rate', val: '2.1%', desc: 'Current system status' },
                                { label: 'Stock Value', val: '$128.5k', desc: 'Warehoused capital' },
                                { label: 'Dead Stock', val: '0.8%', desc: '60+ days immobile' }
                            ].map(stat => (
                                <div key={stat.label} style={{ borderLeft: `2px solid ${tokens.accent}22`, paddingLeft: 20 }}>
                                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', margin: '0 0 4px 0' }}>{stat.label}</p>
                                    <p style={{ fontSize: 20, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{stat.val}</p>
                                    <p style={{ fontSize: 10, color: tokens.muted2, margin: 0 }}>{stat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
             )}
            </>
         )}
      </GlassContainer>

      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .spin-icon { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}
