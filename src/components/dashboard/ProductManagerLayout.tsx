import { useState } from 'react';
import { useStore } from '../../lib/store';
import type { Product } from '../../lib/types';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

import StatsHeader from './StatsHeader';
import FilterBar from './FilterBar';
import ProductTable from './ProductTable';
import ProductCardGrid from './ProductCardGrid';
import BulkActionBar from './BulkActionBar';
import ProductFormDrawer from './ProductFormDrawer';

export default function ProductManagerLayout() {
  const { getFilteredProducts } = useStore();
  const products = getFilteredProducts();
  
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === products.length && products.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(products.map(p => p.id));
    }
  };

  const openAddDrawer = () => {
    setEditingProduct(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (product: Product) => {
    setEditingProduct(product);
    setDrawerOpen(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-7xl mx-auto pb-24"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Inventory
          </h2>
          <p className="text-slate-400 mt-1">Manage your products and stock levels.</p>
        </div>
        <button 
          onClick={openAddDrawer}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg font-medium transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <StatsHeader />
      
      <FilterBar viewMode={viewMode} setViewMode={setViewMode} />

      {viewMode === 'table' ? (
        <ProductTable 
          products={products}
          selectedIds={selectedIds}
          toggleSelect={toggleSelect}
          toggleSelectAll={toggleSelectAll}
          onEdit={openEditDrawer}
        />
      ) : (
        <ProductCardGrid 
          products={products}
          selectedIds={selectedIds}
          toggleSelect={toggleSelect}
          onEdit={openEditDrawer}
        />
      )}

      <BulkActionBar 
        selectedIds={selectedIds} 
        clearSelection={() => setSelectedIds([])} 
      />

      <ProductFormDrawer 
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        product={editingProduct}
      />
    </motion.div>
  );
}
