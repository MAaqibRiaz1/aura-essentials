import { useStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';
import { motion } from 'framer-motion';

export default function DashboardStats() {
  const { products, orders } = useStore();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  const stats = [
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      icon: (
        <svg className="w-6 h-6 text-[#00F0FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      trend: '+12.5%',
      trendUp: true
    },
    {
      title: 'Total Orders',
      value: orders.length,
      icon: (
        <svg className="w-6 h-6 text-[#8A2BE2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      trend: '+5.2%',
      trendUp: true
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      icon: (
        <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      trend: '-2.1%',
      trendUp: false
    },
    {
      title: 'Total Products',
      value: products.length,
      icon: (
        <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      trend: '+1',
      trendUp: true
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-card rounded-xl border border-white/10 bg-[#12131A] p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-lg"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-black/40 rounded-lg border border-white/5">
              {stat.icon}
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trendUp ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
              {stat.trend}
            </span>
          </div>
          <div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold text-white tracking-tight">{stat.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
