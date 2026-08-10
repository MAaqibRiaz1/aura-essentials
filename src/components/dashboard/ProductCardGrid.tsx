import { useStore } from '../../lib/store';
import type { Product } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';
import { Edit2, Trash2, CheckSquare, Square } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardGridProps {
  products: Product[];
  selectedIds: string[];
  toggleSelect: (id: string) => void;
  onEdit: (product: Product) => void;
}

export default function ProductCardGrid({ products, selectedIds, toggleSelect, onEdit }: ProductCardGridProps) {
  const { deleteProduct } = useStore();

  const getStatusColor = (status: string) => {
    if (status === 'active') return 'bg-emerald-500/20 text-emerald-400';
    if (status === 'draft') return 'bg-slate-500/20 text-slate-400';
    return 'bg-amber-500/20 text-amber-400';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product, i) => {
        const isSelected = selectedIds.includes(product.id);
        
        return (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.02 }}
            className={`group relative bg-slate-900/50 border rounded-xl overflow-hidden shadow-lg transition-all ${isSelected ? 'border-blue-500 ring-1 ring-blue-500/50' : 'border-slate-800 hover:border-slate-700'}`}
          >
            {/* Quick Select overlay */}
            <button 
              onClick={() => toggleSelect(product.id)}
              className="absolute top-3 left-3 z-10 text-slate-400 hover:text-blue-400 transition-colors"
            >
              {isSelected ? <CheckSquare className="w-5 h-5 text-blue-500" /> : <Square className="w-5 h-5 opacity-0 group-hover:opacity-100" />}
            </button>

            {/* Actions overlay */}
            <div className="absolute top-3 right-3 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => onEdit(product)} className="p-1.5 bg-slate-900/80 backdrop-blur text-slate-300 hover:text-blue-400 rounded transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
              <button onClick={() => deleteProduct(product.id)} className="p-1.5 bg-slate-900/80 backdrop-blur text-slate-300 hover:text-red-400 rounded transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[4/3] bg-slate-800 relative overflow-hidden">
              {product.image ? (
                <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-600">No Image</div>
              )}
              <div className={`absolute bottom-3 right-3 px-2 py-0.5 rounded text-xs font-medium backdrop-blur-md border border-white/10 ${getStatusColor(product.status)}`}>
                {product.status}
              </div>
            </div>

            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-medium text-slate-200 line-clamp-1">{product.title}</h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{product.sku || product.id}</p>
                </div>
              </div>
              
              <div className="flex items-end justify-between mt-4">
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Price</p>
                  <p className="font-medium text-blue-400">{formatCurrency(product.price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-0.5">Stock</p>
                  <p className={`font-medium ${product.stock === 0 ? 'text-red-400' : product.stock < 10 ? 'text-amber-400' : 'text-slate-300'}`}>
                    {product.stock}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
      
      {products.length === 0 && (
        <div className="col-span-full py-12 text-center text-slate-500 bg-slate-900/50 border border-slate-800 rounded-xl">
          No products match your criteria.
        </div>
      )}
    </div>
  );
}
