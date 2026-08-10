import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../lib/store';
import { submitOrder } from '../../lib/googleSheets';
import { formatCurrency } from '../../lib/utils';
import type { OrderPayload } from '../../lib/types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cart, clearCart, addOrder } = useStore();
  const [formData, setFormData] = useState({ name: '', email: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const orderId = 'AMB-' + Date.now();
      const payload: OrderPayload = {
        orderId,
        customerName: formData.name,
        email: formData.email,
        address: formData.address,
        items: cart.map(item => ({
          productId: item.product.id,
          title: item.product.title,
          price: item.product.price,
          quantity: item.quantity
        })),
        total,
        timestamp: new Date().toISOString()
      };

      await submitOrder(payload);
      addOrder({
        ...payload,
        status: 'pending' as const
      });
      clearCart();
      
      setSuccess(orderId);
      setTimeout(() => {
        setSuccess(null);
        onClose();
      }, 3000);
      
    } catch (err) {
      setError('Failed to submit order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={success ? undefined : onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0B0C10]/80 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(138,43,226,0.15)] z-10"
        >
          {success ? (
            <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-6">
                <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h2>
              <p className="text-gray-400 text-lg mb-2">Thank you for your purchase.</p>
              <p className="text-cyan-400 font-mono">Order ID: {success}</p>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row h-[80vh] max-h-[800px]">
              <div className="flex-1 p-8 md:p-12 overflow-y-auto border-b md:border-b-0 md:border-r border-white/10">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-white">Checkout</h2>
                  <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {error && (
                  <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="input-glass w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="input-glass w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Shipping Address</label>
                    <textarea
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="input-glass w-full h-32 resize-none bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                      placeholder="123 Cyber Street..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading || cart.length === 0}
                    className="w-full btn-gradient bg-gradient-to-r from-violet-600 to-cyan-600 py-4 rounded-xl font-bold text-white text-lg mt-8 disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(138,43,226,0.4)] transition-all hover:from-violet-500 hover:to-cyan-500"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      `Pay ${formatCurrency(total)}`
                    )}
                  </button>
                </form>
              </div>

              <div className="w-full md:w-96 p-8 bg-black/20 flex flex-col hidden md:flex">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold text-white">Order Summary</h3>
                  <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="flex-grow overflow-y-auto space-y-4 mb-6 pr-2">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-violet-900/40 to-cyan-900/40 flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-white/30">{item.product.title.charAt(0)}</span>
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-white font-medium text-sm line-clamp-1">{item.product.title}</h4>
                        <p className="text-gray-400 text-xs mt-1">Qty: {item.quantity}</p>
                        <p className="text-cyan-400 font-medium text-sm mt-1">{formatCurrency(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10 space-y-3">
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-white/5">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
