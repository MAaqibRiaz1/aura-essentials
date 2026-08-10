import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/ui/Navbar';
import CartDrawer from './components/storefront/CartDrawer';
import CheckoutModal from './components/storefront/CheckoutModal';
import ProductGrid from './components/storefront/ProductGrid';
import AdminAuth from './components/admin/AdminAuth';
import DashboardStats from './components/admin/DashboardStats';
import ProductManagerLayout from './components/dashboard/ProductManagerLayout';
import OrderList from './components/admin/OrderList';

import AdminSettings from './components/admin/AdminSettings';
import { Settings } from 'lucide-react';

// ─── Storefront Page ───
function StorefrontPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Static Background Image */}
        <div 
          className="absolute inset-0 bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/aura-logo.png)' }}
        />

        {/* Subtle Overlay to ensure text readability ONLY on the very bottom if needed, otherwise removed for max quality */}
        <div className="absolute inset-0 bg-transparent" />

        {/* Hero Content Overlay (Hidden/Subtle since image has text, but kept for semantics/SEO) */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto opacity-0 translate-y-10">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4 leading-[1.1]">
            <span className="bg-gradient-to-r from-neon-violet via-purple-400 to-electric-cyan bg-clip-text text-transparent">
              Future Tech
            </span>
          </h1>
        </div>

        {/* Bottom gradient fade to blend into products */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080a13] to-transparent" />
      </section>

      {/* Products Section */}
      <section id="products" className="relative z-10 px-4 md:px-8 pb-20 -mt-8">
        <ProductGrid />
      </section>
    </>
  );
}

// ─── Admin Page ───
function AdminPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'settings'>('dashboard');

  return (
    <AdminAuth>
      <div className="relative z-10 min-h-screen pt-20 flex flex-col md:flex-row bg-[#0B0C10]">
        {/* Sidebar */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/10 bg-[#12131A] p-6 flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-visible">
          <div className="hidden md:block mb-8">
            <h2 className="text-xl font-bold bg-gradient-to-r from-neon-violet to-electric-cyan bg-clip-text text-transparent">AURA ADMIN</h2>
            <p className="text-gray-400 text-sm mt-1">Management Console</p>
          </div>
          
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all whitespace-nowrap ${activeTab === 'dashboard' ? 'bg-[#8A2BE2]/20 text-white border border-[#8A2BE2]/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            <span className="font-medium">Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all whitespace-nowrap ${activeTab === 'products' ? 'bg-[#8A2BE2]/20 text-white border border-[#8A2BE2]/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 4 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 20 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            <span className="font-medium">Products</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all whitespace-nowrap ${activeTab === 'orders' ? 'bg-[#8A2BE2]/20 text-white border border-[#8A2BE2]/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            <span className="font-medium">Orders</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all whitespace-nowrap ${activeTab === 'settings' ? 'bg-[#8A2BE2]/20 text-white border border-[#8A2BE2]/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Settings width="20" height="20" />
            <span className="font-medium">Settings</span>
          </button>

          <button 
            onClick={() => {
              // Import useStore at the top if needed or just use it here if it's in scope, but wait, useStore is not imported in AdminPage? Let's check imports.
              // Actually I'll use sessionStorage.removeItem direct and reload
              sessionStorage.removeItem('ambient_admin');
              window.location.reload();
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all whitespace-nowrap mt-auto text-red-400 hover:text-red-300 hover:bg-red-400/10`}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-10 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
                <p className="text-gray-400">Track your store's performance and recent activity.</p>
              </div>
              <DashboardStats />
              <div className="mt-12">
                <h2 className="text-xl font-bold text-white mb-6">Recent Orders</h2>
                <OrderList />
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full overflow-y-auto"
            >
              <ProductManagerLayout />
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Order History</h1>
                <p className="text-gray-400">View and manage customer orders.</p>
              </div>
              <OrderList />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <AdminSettings />
            </motion.div>
          )}
        </div>
      </div>
    </AdminAuth>
  );
}

// ─── App ───
export default function App() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      {/* Ambient Background */}
      <div className="ambient-bg" />

      {/* Navigation */}
      <Navbar />

      {/* Cart Drawer */}
      <CartDrawer onCheckout={() => setCheckoutOpen(true)} />

      {/* Checkout Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <CheckoutModal
            isOpen={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Routes */}
      <main>
        <Routes>
          <Route path="/" element={<StorefrontPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
    </div>
  );
}
