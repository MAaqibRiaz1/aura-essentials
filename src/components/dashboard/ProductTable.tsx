import { useState } from 'react';
import { useStore } from '../../lib/store';
import type { Product } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';
import { Edit2, Archive, Trash2 } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  selectedIds: string[];
  toggleSelect: (id: string) => void;
  toggleSelectAll: () => void;
  onEdit: (product: Product) => void;
}

export default function ProductTable({ products, selectedIds, toggleSelect, toggleSelectAll, onEdit }: ProductTableProps) {
  const { updateProduct, deleteProduct } = useStore();
  const [editingField, setEditingField] = useState<{id: string, field: 'price' | 'stock'} | null>(null);

  const handleInlineSave = (id: string, field: 'price' | 'stock', val: string) => {
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      updateProduct(id, { [field]: num });
    }
    setEditingField(null);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'active': return <span className="px-2 py-1 text-xs rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active</span>;
      case 'draft': return <span className="px-2 py-1 text-xs rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20">Draft</span>;
      case 'archived': return <span className="px-2 py-1 text-xs rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Archived</span>;
      default: return null;
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="px-4 py-3 w-10">
                <input 
                  type="checkbox" 
                  checked={products.length > 0 && selectedIds.length === products.length}
                  onChange={toggleSelectAll}
                  className="rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500/50 cursor-pointer"
                />
              </th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-slate-800/30 transition-colors group">
                <td className="px-4 py-4">
                  <input 
                    type="checkbox" 
                    checked={selectedIds.includes(product.id)}
                    onChange={() => toggleSelect(product.id)}
                    className="rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500/50 cursor-pointer"
                  />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-700">
                      {product.image ? (
                        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">No IMG</div>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">{product.title}</p>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">{product.sku || product.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-400">{product.category}</td>
                <td className="px-4 py-4">{getStatusBadge(product.status)}</td>
                
                {/* Inline Edit: Price */}
                <td 
                  className="px-4 py-4 font-medium text-blue-400 cursor-pointer hover:bg-slate-800/50 rounded"
                  onDoubleClick={() => setEditingField({id: product.id, field: 'price'})}
                >
                  {editingField?.id === product.id && editingField.field === 'price' ? (
                    <input 
                      autoFocus
                      type="number"
                      defaultValue={product.price}
                      className="w-20 bg-slate-950 border border-blue-500 rounded px-2 py-1 text-slate-200 focus:outline-none"
                      onBlur={(e) => handleInlineSave(product.id, 'price', e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleInlineSave(product.id, 'price', e.currentTarget.value)}
                    />
                  ) : (
                    <span>{formatCurrency(product.price)}</span>
                  )}
                </td>

                {/* Inline Edit: Stock */}
                <td 
                  className="px-4 py-4 cursor-pointer hover:bg-slate-800/50 rounded"
                  onDoubleClick={() => setEditingField({id: product.id, field: 'stock'})}
                >
                  {editingField?.id === product.id && editingField.field === 'stock' ? (
                    <input 
                      autoFocus
                      type="number"
                      defaultValue={product.stock}
                      className="w-16 bg-slate-950 border border-blue-500 rounded px-2 py-1 text-slate-200 focus:outline-none"
                      onBlur={(e) => handleInlineSave(product.id, 'stock', e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleInlineSave(product.id, 'stock', e.currentTarget.value)}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${product.stock === 0 ? 'bg-red-500' : product.stock < 10 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                      <span className={product.stock === 0 ? 'text-red-400' : 'text-slate-300'}>{product.stock}</span>
                    </div>
                  )}
                </td>
                
                <td className="px-4 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEdit(product)} className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-colors" title="Edit">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => updateProduct(product.id, {status: product.status === 'archived' ? 'active' : 'archived'})} className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded transition-colors" title="Archive">
                      <Archive className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteProduct(product.id)} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                  No products match your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
