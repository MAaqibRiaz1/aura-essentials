import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';

interface CartDrawerProps {
  onCheckout: () => void;
}

export default function CartDrawer({ onCheckout }: CartDrawerProps) {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQuantity } = useStore();


  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const onClose = () => setCartOpen(false);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0B0C10]/90 backdrop-blur-xl border-l border-white/10 z-50 flex flex-col"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Your Cart</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-violet-900/40 to-cyan-900/40 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-white/30">{item.product.title.charAt(0)}</span>
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <h4 className="text-white font-medium line-clamp-1">{item.product.title}</h4>
                        <button onClick={() => removeFromCart(item.product.id)} className="text-gray-500 hover:text-red-400 ml-2">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-3 bg-black/30 rounded-lg px-2 py-1 border border-white/5">
                          <button onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))} className="text-gray-400 hover:text-white w-6 h-6 flex items-center justify-center">-</button>
                          <span className="text-white text-sm w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="text-gray-400 hover:text-white w-6 h-6 flex items-center justify-center">+</button>
                        </div>
                        <span className="text-cyan-400 font-bold">{formatCurrency(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/20">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-400">Total</span>
                  <span className="text-3xl font-bold text-white">{formatCurrency(total)}</span>
                </div>
                <button 
                  onClick={() => {
                    onClose();
                    onCheckout();
                  }} 
                  className="w-full btn-gradient bg-gradient-to-r from-violet-600 to-cyan-600 py-4 rounded-xl font-bold text-white text-lg shadow-[0_0_20px_rgba(138,43,226,0.4)] transition-all hover:from-violet-500 hover:to-cyan-500"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
