import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';

const CATEGORIES = ['All', 'Audio', 'Peripherals', 'Displays', 'Lifestyle'];

export default function ProductGrid() {
  const { products, addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Default');

  const filteredAndSortedProducts = useMemo(() => {
    let result = products;

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      result = result.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    switch (sortBy) {
      case 'Price Low-High':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'Price High-Low':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'Name A-Z':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(138,43,226,0.5)]' : 'bg-white/5 text-gray-300 hover:bg-white/10'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-glass flex-grow md:w-64"
          />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="input-glass bg-[#0B0C10] text-white"
          >
            <option>Default</option>
            <option>Price Low-High</option>
            <option>Price High-Low</option>
            <option>Name A-Z</option>
          </select>
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence>
          {filteredAndSortedProducts.map((product) => (
            <motion.div
              layoutId={`product-${product.id}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
              className="glass-card flex flex-col h-full overflow-hidden"
            >
              <div className="relative aspect-square w-full bg-gradient-to-br from-violet-900/40 to-cyan-900/40 flex items-center justify-center">
                <span className="text-6xl font-bold text-white/20">{product.title.charAt(0)}</span>
                <div className="absolute top-4 left-4">
                  <span className="badge badge-violet bg-violet-600 px-3 py-1 rounded-full text-xs text-white">{product.category}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{product.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-cyan-400">{formatCurrency(product.price)}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="btn-gradient bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 px-4 py-2 rounded-lg font-medium text-white shadow-[0_0_15px_rgba(138,43,226,0.5)] transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredAndSortedProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
