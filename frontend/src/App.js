import React, { useState, useMemo, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import OrdersAdminPage from './pages/admin/OrdersAdminPage';
import ProductsAdminPage from './pages/admin/ProductsAdminPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';
import AdminSupportPage from './pages/admin/AdminSupportPage';
import AdminMarketingPage from './pages/admin/AdminMarketingPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminPaymentsPage from './pages/admin/AdminPaymentsPage';
import AdminInventoryPage from './pages/admin/AdminInventoryPage';
import AdminCMSPage from './pages/admin/AdminCMSPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';
import AdminSecurityPage from './pages/admin/AdminSecurityPage';
import ClientLayout from './pages/ClientLayout';
import AuthPage from './pages/AuthPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import ProfilePage from './pages/ProfilePage';
import OrdersPage from './pages/OrdersPage';
import SettingsPage from './pages/SettingsPage';
import WishlistPage from './pages/WishlistPage';
import AddressesPage from './pages/AddressesPage';
import PaymentsPage from './pages/PaymentsPage';
import SupportPage from './pages/SupportPage';
import Footer from './components/Footer';
import { PRODUCTS } from './data/products';
import { tokens, font } from './tokens';

// Wrapper to avoid changing ProductDetailPage.js props (preserves existing design)
const ProductRouteWrapper = ({ onAddToCart, onNavigate, isMobile }) => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  if (!product) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tokens.ink, background: tokens.bg, fontFamily: font, fontSize: 24, fontWeight: 900 }}>Product Not Found</div>;
  return <ProductDetailPage product={product} onAddToCart={onAddToCart} onNavigate={onNavigate} isMobile={isMobile} />;
};

export default function App() {
  const [user, setUser] = useLocalStorageState('vera_user', { name: 'Yves', email: 'yves@vera.store', phone: '+250 780 000 000', avatar: null });
  const [cart, setCart] = useLocalStorageState('vera_cart', []);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [menuOpen, setMenuOpen] = useState(false);

  const [wishlist, setWishlist] = useLocalStorageState('vera_wishlist', []);
  const [orders, setOrders] = useLocalStorageState('vera_orders', [
    { id: 'VR-290192', item: 'Vera Core Tee 01', price: '$85.00', status: 'Shipped', date: '24 Mar 26' },
    { id: 'VR-290045', item: 'Infinite Verse Hoodie', price: '$145.00', status: 'Processing', date: '18 Mar 26' },
  ]);

  const [addresses, setAddresses] = useLocalStorageState('vera_addresses', [
    { id: 1, label: 'Home', name: 'Yves', street: '123 Verse St', city: 'Kigali', state: 'KN', zip: '0000', country: 'Rwanda', isDefault: true },
    { id: 2, label: 'Studio', name: 'Yves Developer', street: '456 Thread Ave', city: 'Kigali', state: 'KN', zip: '0001', country: 'Rwanda' },
  ]);
  const [payments, setPayments] = useLocalStorageState('vera_payments', [
    { id: 1, last4: '4242', expiry: '12/28', type: 'visa', isDefault: true },
    { id: 2, last4: '9876', expiry: '05/26', type: 'mastercard' },
  ]);
  const [tickets, setTickets] = useLocalStorageState('vera_tickets', [
    { id: 1, subject: 'Order #VR-290192 Shipped', status: 'Closed', date: '25 Mar 26' },
    { id: 2, subject: 'Piece Authentication Inquiry', status: 'Active', date: '28 Mar 26' },
  ]);

  const [clientSettings, setClientSettings] = useLocalStorageState('vera_client_settings', {
    notifications: true,
    marketing: false,
    twoFactor: true
  });

  const navigateTo = useNavigate();
  const location = useLocation();

  // Map React Router path back to legacy string format for components like Navbar that highlight active "page"
  const routeToPage = (path) => {
    if (path === '/') return 'home';
    if (path.startsWith('/product')) return 'product';
    return path.replace('/', '') || 'home';
  };
  const currentPageString = routeToPage(location.pathname);

  const navigateLegacy = (p) => {
    setMenuOpen(false);
    const newPath = p === 'home' ? '/' : `/${p}`;
    if (location.pathname !== newPath) {
      window.scrollTo(0, 0);
    }
    navigateTo(newPath);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    navigateLegacy('home');
  };

  const handleUpdateProfile = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
  };

  const handleAddAddress = (addr) => {
    const newAddr = { ...addr, id: Date.now(), isDefault: addresses.length === 0 };
    setAddresses(prev => [...prev, newAddr]);
  };
  const handleDeleteAddress = (id) => setAddresses(prev => prev.filter(a => a.id !== id));
  const handleSetPrimaryAddress = (id) => {
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));
  };

  const handleAddPayment = (card) => {
    const newCard = { ...card, id: Date.now(), isDefault: payments.length === 0 };
    setPayments(prev => [...prev, newCard]);
  };
  const handleDeletePayment = (id) => setPayments(prev => prev.filter(p => p.id !== id));

  const handleAddTicket = (ticket) => {
    const newTicket = { ...ticket, id: Date.now(), status: 'Active', date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }) };
    setTickets(prev => [newTicket, ...prev]);
  };

  const handleLogout = () => {
    setUser(null);
    navigateLegacy('home');
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  const productsForSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.verse && p.verse.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const handleAddToCart = (product, variant = 'Default · Size: M') => {
    setCart(prev => {
      const key = product.id + variant;
      const existing = prev.find(i => i.key === key);
      if (existing) return prev.map(i => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, key, variant, qty: 1 }];
    });
  };

  const handleQtyChange = (key, delta) => {
    setCart(prev => prev.map(i => (i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  };

  const handleRemove = key => setCart(prev => prev.filter(i => i.key !== key));

  const handleWishlistToggle = (product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  const handleViewProduct = product => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
    navigateTo(`/product/${product.id}`);
  };

  return (
    <div style={{ 
      fontFamily: font, 
      background: tokens.bg, 
      minHeight: '100vh', 
      color: tokens.ink,
      overflowX: 'clip',
      overflowY: (menuOpen || location.pathname.startsWith('/admin') || ['/profile', '/orders', '/settings', '/wishlist', '/addresses', '/payments', '/support'].some(p => location.pathname.startsWith(p))) ? 'hidden' : 'visible',
      position: 'relative',
      height: (location.pathname.startsWith('/admin') || ['/profile', '/orders', '/settings', '/wishlist', '/addresses', '/payments', '/support'].some(p => location.pathname.startsWith(p))) ? '100vh' : 'auto',
    }}>
      <style>{`
        ::-webkit-scrollbar { display: none; }
        * { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      <Navbar
        user={user}
        onLogout={handleLogout}
        currentPage={currentPageString}
        cartCount={cartCount}
        onNavigate={navigateLegacy}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isMobile={isMobile}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* Cinematic Recede Wrapper */}
      <div style={{ 
        transition: 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)',
        transform: menuOpen ? 'scale(0.94) translateY(24px)' : 'scale(1) translateY(0)',
        filter: menuOpen ? 'blur(16px) brightness(0.4)' : 'blur(0) brightness(1)',
        pointerEvents: menuOpen ? 'none' : 'auto',
        transformOrigin: 'top center',
        zIndex: 5,
        position: 'relative',
        opacity: menuOpen ? 0.6 : 1,
        borderRadius: (menuOpen && !location.pathname.startsWith('/admin')) ? 40 : 0,
        overflow: 'hidden',
        boxShadow: (menuOpen && !location.pathname.startsWith('/admin')) ? '0 40px 100px rgba(0,0,0,0.8)' : 'none'
      }}>
        
        <Routes>
          <Route path="/" element={
            <HomePage
              products={productsForSearch}
              onAddToCart={handleAddToCart}
              onViewProduct={handleViewProduct}
              onNavigate={navigateLegacy}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              wishlist={wishlist}
              onToggleWishlist={handleWishlistToggle}
              isMobile={isMobile}
            />
          } />
          
          <Route path="/shop" element={
            <ShopPage
              products={productsForSearch}
              onAddToCart={handleAddToCart}
              onViewProduct={handleViewProduct}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              wishlist={wishlist}
              onToggleWishlist={handleWishlistToggle}
              isMobile={isMobile}
            />
          } />

          <Route path="/cart" element={
            <CartPage
              cart={cart}
              onQtyChange={handleQtyChange}
              onRemove={handleRemove}
              onNavigate={navigateLegacy}
              isMobile={isMobile}
            />
          } />

          <Route path="/checkout" element={
            <CheckoutPage 
              cart={cart}
              user={user}
              onNavigate={navigateLegacy}
              isMobile={isMobile}
              onClearCart={() => setCart([])}
              onAddOrder={(order) => setOrders(prev => [order, ...prev])}
            />
          } />

          <Route path="/product/:id" element={
            <ProductRouteWrapper
              onAddToCart={handleAddToCart}
              onNavigate={navigateLegacy}
              isMobile={isMobile}
            />
          } />

          <Route path="/login" element={<AuthPage onLogin={handleLogin} onNavigate={navigateLegacy} isMobile={isMobile} />} />
          <Route path="/about" element={<AboutPage isMobile={isMobile} />} />
          <Route path="/privacy" element={<PrivacyPage isMobile={isMobile} />} />
          <Route path="/terms" element={<TermsPage isMobile={isMobile} />} />

          {/* Collector Dashboard Routes */}
          <Route element={<ClientLayout user={user} orders={orders} wishlist={wishlist} onLogout={handleLogout} isMobile={isMobile} onNavigate={navigateLegacy} />}>
            <Route path="profile" element={<ProfilePage user={user} onUpdateProfile={handleUpdateProfile} orders={orders} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
            <Route path="orders" element={<OrdersPage orders={orders} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
            <Route path="settings" element={<SettingsPage clientSettings={clientSettings} setClientSettings={setClientSettings} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
            <Route path="wishlist" element={<WishlistPage wishlist={wishlist} onToggleWishlist={handleWishlistToggle} onAddToCart={handleAddToCart} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
            <Route path="addresses" element={<AddressesPage addresses={addresses} onAdd={handleAddAddress} onDelete={handleDeleteAddress} onSetPrimary={handleSetPrimaryAddress} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
            <Route path="payments" element={<PaymentsPage payments={payments} onAdd={handleAddPayment} onDelete={handleDeletePayment} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
            <Route path="support" element={<SupportPage tickets={tickets} onAddTicket={handleAddTicket} isMobile={isMobile} onNavigate={navigateLegacy} onLogout={handleLogout} />} />
          </Route>
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout onLogout={handleLogout} isMobile={isMobile} onNavigate={navigateLegacy} searchQuery={searchQuery} />}>
            <Route index element={<DashboardPage orders={orders} />} />
            <Route path="orders" element={<OrdersAdminPage orders={orders} setOrders={setOrders} />} />
            <Route path="products" element={<ProductsAdminPage />} />
            <Route path="reviews" element={<AdminReviewsPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route path="inventory" element={<AdminInventoryPage />} />
            <Route path="cms" element={<AdminCMSPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="security" element={<AdminSecurityPage />} />
            <Route path="support" element={<AdminSupportPage />} />
            <Route path="marketing" element={<AdminMarketingPage />} />
            <Route path="payments" element={<AdminPaymentsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
          
        </Routes>

        {!location.pathname.startsWith('/admin') && (
          <Footer 
            onNavigate={navigateLegacy} 
            isMobile={isMobile} 
            variant={['profile', 'orders', 'settings', 'wishlist', 'addresses', 'payments', 'support'].includes(currentPageString) ? 'minimal' : 'full'} 
          />
        )}
      </div>

      {/* Global Dim Overlay for ultra-pro feel */}
      {menuOpen && (
        <div 
          onClick={() => setMenuOpen(false)}
          style={{ 
            position: 'fixed', inset: 0, zIndex: 10, cursor: 'pointer',
            background: 'transparent'
          }} 
        />
      )}
    </div>
  );
}
