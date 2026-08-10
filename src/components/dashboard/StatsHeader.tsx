import { useStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';
import { Package, DollarSign, AlertCircle, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StatsHeader() {
  const { products } = useStore();

  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const lowStockCount = products.filter(p => p.stock < 10).length;
  
  // Find top category by stock density
  const categoryStock = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + p.stock;
    return acc;
  }, {} as Record<string, number>);
  
  let topCategory = 'N/A';
  let maxStock = 0;
  for (const [category, stock] of Object.entries(categoryStock)) {
    if (stock > maxStock) {
      maxStock = stock;
      topCategory = category;
    }
  }

  const metrics = [
    {
      title: 'Total Products',
      value: totalProducts.toString(),
      icon: <Package className="w-5 h-5 text-blue-400" />,
      subtext: 'Active catalog items',
      border: 'border-blue-500/20'
    },
    {
      title: 'Inventory Value',
      value: formatCurrency(totalValue),
      icon: <DollarSign className="w-5 h-5 text-green-400" />,
      subtext: 'Total stock value',
      border: 'border-green-500/20'
    },
    {
      title: 'Stock Alerts',
      value: lowStockCount.toString(),
      icon: <AlertCircle className={`w-5 h-5 ${lowStockCount > 0 ? 'text-amber-400' : 'text-gray-400'}`} />,
      subtext: 'Items < 10 in stock',
      border: lowStockCount > 0 ? 'border-amber-500/30' : 'border-white/5'
    },
    {
      title: 'Top Category',
      value: topCategory,
      icon: <TrendingUp className="w-5 h-5 text-purple-400" />,
      subtext: 'By stock volume',
      border: 'border-purple-500/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className={`bg-slate-900/50 border ${metric.border} rounded-xl p-4 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-400">{metric.title}</h3>
            {metric.icon}
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
            <p className="text-xs text-slate-500">{metric.subtext}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
