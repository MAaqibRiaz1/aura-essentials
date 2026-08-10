import { useStore } from '../../lib/store';
import { Trash2, Archive, CheckCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BulkActionBarProps {
  selectedIds: string[];
  clearSelection: () => void;
}

export default function BulkActionBar({ selectedIds, clearSelection }: BulkActionBarProps) {
  const { deleteProducts, updateProductsStatus } = useStore();

  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedIds.length} products?`)) {
      deleteProducts(selectedIds);
      clearSelection();
    }
  };

  const handleBulkStatus = (status: 'active' | 'draft' | 'archived') => {
    updateProductsStatus(selectedIds, status);
    clearSelection();
  };

  return (
    <AnimatePresence>
      {selectedIds.length > 0 && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl p-2 flex items-center gap-4"
        >
          <div className="px-4 py-2 bg-slate-900 rounded-xl text-sm font-medium text-slate-300">
            <span className="text-blue-400 font-bold">{selectedIds.length}</span> selected
          </div>
          
          <div className="h-6 w-px bg-slate-700" />
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleBulkStatus('active')}
              className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-lg text-sm text-slate-300 hover:text-emerald-400 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              Set Active
            </button>
            <button 
              onClick={() => handleBulkStatus('archived')}
              className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-lg text-sm text-slate-300 hover:text-amber-400 transition-colors"
            >
              <Archive className="w-4 h-4" />
              Archive
            </button>
            <button 
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 rounded-lg text-sm text-slate-300 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
          
          <div className="h-6 w-px bg-slate-700" />
          
          <button 
            onClick={clearSelection}
            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
