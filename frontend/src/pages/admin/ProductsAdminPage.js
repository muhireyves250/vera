import React, { useState, useRef, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import Papa from 'papaparse';
import { tokens, font } from '../../tokens';
import { PRODUCTS, FALLBACK_IMAGES } from '../../data/products';
import { 
  GlassContainer, 
  ProStyles, 
  ToastContainer,
  ProSectionHeader,
  ProModal,
  ProField,
  Toggle,
  StatusDot,
  ProConfirmModal
} from '../../components/admin/ProComponents';

export default function ProductsAdminPage() {
  const { searchQuery } = useOutletContext();
  const [productList, setProductList] = useState(PRODUCTS.map(p => ({ 
    ...p, 
    status: p.soldOut ? 'Draft' : 'Published',
    sku: p.sku || `VR-${p.id.toString().substring(0, 6)}`,
    lastEdited: 'Just now',
    performance: Math.floor(Math.random() * 40) + 60, // Simulated %
    images: p.images || [FALLBACK_IMAGES[p.id % FALLBACK_IMAGES.length]]
  })));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('directory');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isImporting, setIsImporting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [activeSection, setActiveSection] = useState('core'); // core, inventory, seo, media
  const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, id: null });

  const fileInputRef = useRef(null);
  const mediaInputRef = useRef(null);
  const CATEGORIES = ['T-Shirts', 'Hoodies', 'Outerwear', 'Bottoms', 'Accessories'];

  const [formData, setFormData] = useState({
    name: '', category: 'Hoodies', price: '', compareAtPrice: '', sku: '', status: 'Published',
    description: '', seoTitle: '', seoDesc: '', seoKeywords: '',
    variants: [{ size: 'M', color: 'Essential Black', stock: 20 }],
    images: []
  });

  // UI HELPERS
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const calculateTotalStock = (p) => p.variants ? p.variants.reduce((acc, v) => acc + v.stock, 0) : (p.soldOut ? 0 : 50);

  const openModal = (product = null) => {
    setActiveSection('core');
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        compareAtPrice: product.compareAtPrice || '',
        sku: product.sku || `VR-${product.id}`,
        status: product.status || 'Published',
        description: product.description || '',
        seoTitle: product.seoTitle || product.name,
        seoDesc: product.seoDesc || '',
        seoKeywords: product.seoKeywords || '',
        variants: product.variants || [{ size: 'M', color: 'Essential Black', stock: product.soldOut ? 0 : 25 }],
        images: product.images || []
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '', category: CATEGORIES[0], price: '', compareAtPrice: '', sku: `VR-${Date.now().toString().substring(7)}`, status: 'Published',
        description: '', seoTitle: '', seoDesc: '', seoKeywords: '',
        variants: [{ size: 'OS', color: 'Default', stock: 10 }],
        images: []
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) {
        addToast('Identifier and Valuation required', 'error');
        return;
    }
    const totalStock = formData.variants.reduce((acc, v) => acc + v.stock, 0);
    const updatedStatus = totalStock === 0 ? 'Draft' : formData.status;

    if (editingProduct) {
       setProductList(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...formData, status: updatedStatus, lastEdited: 'Just now' } : p));
       addToast(`${formData.name} configurations updated`);
    } else {
       const newProduct = { 
         id: Date.now(), ...formData, status: updatedStatus, lastEdited: 'Just now', performance: 85
       };
       setProductList([newProduct, ...productList]);
       addToast(`${formData.name} approved and released to catalogue`);
    }
    setIsModalOpen(false);
  };

  const handleFileEvent = (e) => {
    const files = e.target.files || e.dataTransfer.files;
    if (files) {
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (event) => {
                setFormData(prev => ({
                    ...prev,
                    images: [...prev.images, event.target.result]
                }));
                addToast('Asset staged for unit manifest', 'success');
            };
            reader.readAsDataURL(file);
        });
    }
  };

  const removeImage = (idx) => {
    setFormData(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== idx)
    }));
    addToast('Asset decommissioned from session', 'notice');
  };

  const handleCSVImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsImporting(true);
      addToast('Ingesting operational manifest...', 'notice');
      Papa.parse(file, {
        header: true,
        complete: (results) => {
          const imported = results.data.filter(d => d.name && d.price).map((d, i) => ({
             id: Date.now() + i,
             name: d.name, category: d.category || 'Outerwear', price: d.price, status: 'Published', 
             sku: d.sku || `VR-IMP-${i}`, performance: 72, lastEdited: 'Manifest Import',
             variants: [{ size: d.size || 'OS', color: d.color || 'Basic', stock: parseInt(d.stock) || 12 }],
             images: [FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]]
          }));
          setProductList(prev => [...imported, ...prev]);
          setIsImporting(false);
          addToast(`${imported.length} new pieces synchronised`);
        }
      });
    }
  };

  const handleExportCSV = () => {
    setIsExporting(true);
    addToast('Compiling high-fidelity manifest...', 'notice');
    setTimeout(() => {
        const header = ["ID", "Name", "Category", "Price", "SKU", "Status", "Stock"].join(",");
        const rows = productList.map(p => [p.id, p.name, p.category, p.price, p.sku, p.status, calculateTotalStock(p)].join(","));
        const csvContent = "data:text/csv;charset=utf-8," + [header, ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `VERA_CATALOG_EXPORT_${new Date().toISOString().substring(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsExporting(false);
        addToast('Catalog database exported successfully');
    }, 1200);
  };

  const bulkDelete = () => {
    setProductList(prev => prev.filter(p => !selectedIds.includes(p.id)));
    setSelectedIds([]);
    addToast(`${selectedIds.length} pieces decommissioned`, 'notice');
  };

  const filteredProducts = useMemo(() => {
    return productList.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchQuery?.toLowerCase() || '') || 
                          p.category.toLowerCase().includes(searchQuery?.toLowerCase() || '');
        const matchTab = activeTab === 'directory' || 
                         (activeTab === 'inventory' && calculateTotalStock(p) < 10) ||
                         (activeTab === 'performance' && p.performance > 80);
        return matchSearch && matchTab;
    });
  }, [productList, searchQuery, activeTab]);

  return (
    <div className="fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ProStyles />
      <ToastContainer toasts={toasts} />

      <ProConfirmModal 
        isOpen={confirmDelete.isOpen}
        onClose={() => setConfirmDelete({ isOpen: false, id: null })}
        title="Revoke Piece"
        message="Permanently remove this asset from the global catalogue hub? This operation is irreversible and will affect active digital storefronts."
        onConfirm={() => {
            setProductList(prev => prev.filter(p => p.id !== confirmDelete.id));
            setConfirmDelete({ isOpen: false, id: null });
            addToast('Piece decommissioned from manifest', 'notice');
        }}
        confirmText="Confirm Deletion"
      />

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, textTransform: 'uppercase', color: tokens.ink, marginBottom: 4, letterSpacing: '-0.04em' }}>Catalog</h1>
          <p style={{ color: tokens.muted2, fontSize: 12, margin: 0, fontWeight: 500 }}>High-fidelity product engineering and asset management.</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {selectedIds.length > 0 && (
              <div className="fade-in" style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.03)', padding: '8px 16px', borderRadius: 16, border: `1px solid ${tokens.accent}44` }}>
                  <span style={{ fontSize: 9, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{selectedIds.length} Block Selection</span>
                  <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.1)' }} />
                  <button onClick={bulkDelete} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: 9, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase' }}>Decommission</button>
              </div>
          )}
          <button 
                onClick={handleExportCSV}
                disabled={isExporting}
                className="save-button-pro" 
                style={{ background: 'rgba(255,255,255,0.03)', color: tokens.ink, border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em' }}
          >
            {isExporting ? 'Exporting...' : 'Export DB'}
          </button>
          <label className="save-button-pro" style={{ background: 'rgba(255,255,255,0.03)', color: tokens.ink, border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 8 }}>
            Sync Manifest
            <input type="file" accept=".csv" style={{ display: 'none' }} onChange={handleCSVImport} />
          </label>
          <button 
            onClick={() => openModal()}
            className="save-button-pro"
            style={{ 
              background: tokens.accent, color: tokens.accentText, border: 'none', padding: '10px 24px', 
              borderRadius: 12, fontSize: 11, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em'
            }}
          >
            Release Piece
          </button>
        </div>
      </div>

      {/* KPI METRICS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24, flexShrink: 0 }}>
         {[
            { label: 'Total Pieces', value: productList.length, icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', color: tokens.ink },
            { label: 'Out of Stock', value: productList.filter(p => calculateTotalStock(p) === 0).length, icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', color: '#ef4444' },
            { label: 'Market Interest', value: '88%', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', color: tokens.success },
            { label: 'Active Drafts', value: productList.filter(p => p.status === 'Draft').length, icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z', color: tokens.accent }
         ].map((stat, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 24, padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 8px 0' }}>{stat.label}</p>
                    <p style={{ fontSize: 28, fontWeight: 900, color: tokens.ink, margin: 0, letterSpacing: '-0.03em' }}>{stat.value}</p>
                </div>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={stat.icon}/></svg>
                </div>
            </div>
         ))}
      </div>

      {/* TABS */}
      <div className="no-scrollbar" style={{ display: 'flex', gap: 24, marginBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)`, flexShrink: 0, overflowX: 'auto', whiteSpace: 'nowrap' }}>
         {['directory', 'inventory', 'performance'].map(tab => (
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
             {tab === 'directory' ? 'Catalog Directory' : tab === 'inventory' ? 'Stock Criticality' : 'Market Velocity'}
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
                                onClick={() => setSelectedIds(selectedIds.length === filteredProducts.length ? [] : filteredProducts.map(p => p.id))}
                                style={{ width: 16, height: 16, borderRadius: 4, background: selectedIds.length > 0 ? tokens.accent : 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                {selectedIds.length > 0 && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>}
                            </div>
                        </th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Identifier</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Category</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Valuation</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Intelligence</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>State</th>
                        <th style={{ padding: '16px', fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'right' }}>Management</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredProducts.map(product => {
                        const stock = calculateTotalStock(product);
                        const isSelected = selectedIds.includes(product.id);
                        return (
                            <tr 
                                key={product.id} 
                                onClick={() => openModal(product)}
                                className="item-row" 
                                style={{ 
                                    borderBottom: `1px solid rgba(255,255,255,0.04)`, 
                                    cursor: 'pointer', 
                                    transition: 'all 0.2s', 
                                    background: isSelected ? 'rgba(255,255,255,0.02)' : 'transparent'
                                }}
                            >
                                <td style={{ padding: '16px' }} onClick={e => e.stopPropagation()}>
                                    <div 
                                        onClick={() => setSelectedIds(prev => isSelected ? prev.filter(i => i !== product.id) : [...prev, product.id])}
                                        style={{ width: 16, height: 16, borderRadius: 4, background: isSelected ? tokens.accent : 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        {isSelected && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>}
                                    </div>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                        <div style={{ width: 44, height: 56, background: tokens.surface3, borderRadius: 12, border: `1px solid rgba(255,255,255,0.08)`, overflow: 'hidden', flexShrink: 0 }}>
                                            <img src={(product.images && product.images[0]) || FALLBACK_IMAGES[product.id % FALLBACK_IMAGES.length]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 2px 0' }}>{product.name}</p>
                                            <p style={{ fontSize: 10, color: tokens.muted2, margin: 0, fontWeight: 700 }}>{product.sku}</p>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <span style={{ fontSize: 10, fontWeight: 900, color: tokens.accent, background: `${tokens.accent}12`, border: `1px solid ${tokens.accent}22`, padding: '4px 10px', borderRadius: 6, textTransform: 'uppercase' }}>{product.category}</span>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <p style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, margin: 0 }}>${product.price}</p>
                                    {product.oldPrice && <p style={{ fontSize: 11, color: tokens.muted2, margin: 0, textDecoration: 'line-through' }}>${product.oldPrice}</p>}
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ width: 120 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                            <p style={{ fontSize: 9, fontWeight: 900, color: tokens.muted2, textTransform: 'uppercase' }}>Stock</p>
                                            <p style={{ fontSize: 10, fontWeight: 900, color: stock < 5 ? '#ef4444' : tokens.ink }}>{stock} Units</p>
                                        </div>
                                        <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
                                            <div style={{ width: `${Math.min(100, stock)}%`, height: '100%', background: stock < 20 ? (stock < 5 ? '#ef4444' : tokens.accent) : tokens.success }} />
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <StatusDot status={product.status === 'Published' ? 'Online' : 'Offline'} />
                                        <span style={{ fontSize: 10, fontWeight: 900, color: product.status === 'Published' ? tokens.success : tokens.muted2, textTransform: 'uppercase' }}>{product.status}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '16px', textAlign: 'right' }}>
                                    <div style={{ display: 'inline-flex', gap: 12 }}>
                                        <button style={{ background: 'none', border: 'none', color: tokens.muted2, cursor: 'pointer', padding: 4 }} className="item-action">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>
                                        </button>
                                        <button onClick={e => { e.stopPropagation(); setConfirmDelete({ isOpen: true, id: product.id }); }} style={{ background: 'none', border: 'none', color: tokens.muted2, cursor: 'pointer', padding: 4 }} className="item-action">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
      </GlassContainer>

      {/* PRODUCT EDITOR */}
      <ProModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingProduct ? "Synchronise Piece" : "Engineer New Piece"} 
        subtitle="Catalog architectural synchronisation and asset manifest."
        maxWidth={840}
        confirmText="Push Manifest"
        onConfirm={handleSave}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 40 }}>
            {/* IN-MODAL TABS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderRight: '1px solid rgba(255,255,255,0.04)', paddingRight: 20 }}>
                {[
                    { id: 'core', label: 'Core Intel', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
                    { id: 'inventory', label: 'Variant Matrix', icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' },
                    { id: 'seo', label: 'Search Intel', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
                    { id: 'media', label: 'Asset Hub', icon: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' }
                ].map(sec => (
                    <button 
                        key={sec.id}
                        onClick={() => setActiveSection(sec.id)}
                        style={{ 
                            background: activeSection === sec.id ? 'rgba(255,255,255,0.05)' : 'transparent', 
                            border: 'none', padding: '12px 16px', borderRadius: 12,
                            display: 'flex', alignItems: 'center', gap: 12,
                            cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={activeSection === sec.id ? tokens.accent : tokens.muted2} strokeWidth="2.5"><path d={sec.icon}/></svg>
                        <span style={{ fontSize: 11, fontWeight: 900, color: activeSection === sec.id ? tokens.ink : tokens.muted2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{sec.label}</span>
                    </button>
                ))}
            </div>

            {/* SECTIONS */}
            <div className="fade-in">
                {activeSection === 'core' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <ProField label="Piece Nomenclature">
                            <input type="text" className="pro-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Essential Jumper v2" />
                        </ProField>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                            <ProField label="Category Hub">
                                <select className="pro-select" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </ProField>
                            <ProField label="Piece Protocol ID (SKU)">
                                <input type="text" className="pro-input" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
                            </ProField>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                            <ProField label="Valuation ($)">
                                <input type="number" className="pro-input" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                            </ProField>
                            <ProField label="Catalogue Status">
                                <select className="pro-select" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                                    <option value="Published">Published (Live)</option>
                                    <option value="Draft">Draft (Architectural)</option>
                                </select>
                            </ProField>
                        </div>
                    </div>
                )}

                {activeSection === 'inventory' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <ProSectionHeader title="Variant Matrix" subtitle="Defining size, color, and stock distribution." />
                        <div style={{ display: 'grid', gap: 12 }}>
                            {formData.variants.map((v, i) => (
                                <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 100px 40px', gap: 12, alignItems: 'center' }}>
                                    <input type="text" placeholder="Size" className="pro-input" value={v.size} onChange={e => {
                                        const n = [...formData.variants]; n[i].size = e.target.value; setFormData({...formData, variants: n});
                                    }} style={{ textAlign: 'center' }} />
                                    <input type="text" placeholder="Identity" className="pro-input" value={v.color} onChange={e => {
                                        const n = [...formData.variants]; n[i].color = e.target.value; setFormData({...formData, variants: n});
                                    }} />
                                    <input type="number" placeholder="Units" className="pro-input" value={v.stock} onChange={e => {
                                        const n = [...formData.variants]; n[i].stock = parseInt(e.target.value) || 0; setFormData({...formData, variants: n});
                                    }} />
                                    <button onClick={() => setFormData({...formData, variants: formData.variants.filter((_, idx) => idx !== i)})} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setFormData({...formData, variants: [...formData.variants, { size: 'OS', color: 'Essential Black', stock: 10 }]})} style={{ background: 'rgba(255,255,255,0.02)', border: `1px dashed rgba(255,255,255,0.1)`, borderRadius: 12, padding: 12, fontSize: 10, fontWeight: 900, color: tokens.accent, textTransform: 'uppercase', cursor: 'pointer' }}>+ Add Variant Profile</button>
                    </div>
                )}

                {activeSection === 'seo' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <ProSectionHeader title="Discovery Logic" subtitle="Search engine indexing and algorithmic visibility." />
                        <ProField label="Algorithmic Title">
                            <input type="text" className="pro-input" value={formData.seoTitle} onChange={e => setFormData({...formData, seoTitle: e.target.value})} />
                        </ProField>
                        <ProField label="Meta Description Manifest">
                            <textarea className="pro-input" rows={4} value={formData.seoDesc} onChange={e => setFormData({...formData, seoDesc: e.target.value})} style={{ resize: 'none' }} />
                        </ProField>
                        <ProField label="Search Keywords (CSV Tagging)">
                            <input type="text" className="pro-input" placeholder="e.g. streetwear, premium, drop" value={formData.seoKeywords} onChange={e => setFormData({...formData, seoKeywords: e.target.value})} />
                        </ProField>
                    </div>
                )}

                {activeSection === 'media' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <input type="file" ref={mediaInputRef} style={{ display: 'none' }} multiple accept="image/*" onChange={handleFileEvent} />
                        <div 
                          onClick={() => mediaInputRef.current.click()}
                          onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = tokens.accent; }}
                          onDragLeave={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                          onDrop={(e) => {
                              e.preventDefault();
                              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                              handleFileEvent(e);
                          }}
                          style={{ 
                            padding: '60px 40px', background: 'rgba(255,255,255,0.015)', border: `2px dashed rgba(255,255,255,0.08)`, borderRadius: 24, textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s ease'
                          }} className="drop-zone-pro">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={tokens.muted2} strokeWidth="2.5" style={{ marginBottom: 16 }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                            <p style={{ fontSize: 13, fontWeight: 900, color: tokens.ink, margin: '0 0 4px 0' }}>Authorise Visual Assets</p>
                            <p style={{ fontSize: 11, color: tokens.muted2, margin: 0 }}>High-fidelity product imagery. Drag or Browse.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                            {formData.images.map((img, i) => (
                                <div key={i} style={{ aspectRatio: '3/4', background: tokens.surface3, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', position: 'relative' }} className="asset-card-pro">
                                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <button onClick={(e) => { e.stopPropagation(); removeImage(i); }} style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: '50%', background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(4px)' }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                    </button>
                                </div>
                            ))}
                            {[...Array(Math.max(0, 4 - formData.images.length))].map((_, i) => (
                                <div key={i} style={{ aspectRatio: '3/4', background: 'rgba(255,255,255,0.01)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </ProModal>

      <style>{`
        .item-row:hover { background: rgba(255,255,255,0.02) !important; filter: brightness(1.1); }
        .pro-input { background: rgba(255,255,255,0.02) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: 12px !important; padding: 12px 16px !important; color: ${tokens.ink} !important; font-family: ${font} !important; font-size: 13px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; transition: all 0.2s; }
        .pro-input:focus { border-color: ${tokens.accent} !important; box-shadow: 0 0 0 1px ${tokens.accent}22 !important; }
        .pro-select { background: rgba(255,255,255,0.02) !important; border: 1px solid rgba(255,255,255,0.08) !important; border-radius: 12px !important; padding: 12px 16px !important; color: ${tokens.ink} !important; font-family: ${font} !important; font-size: 13px !important; outline: none !important; width: 100% !important; box-sizing: border-box !important; }
        .drop-zone-pro:hover { border-color: ${tokens.accent} !important; background: rgba(255,255,255,0.03) !important; }
      `}</style>
    </div>
  );
}
