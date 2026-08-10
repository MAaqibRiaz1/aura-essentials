import { useStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';

export default function OrderList() {
  const { orders, updateOrderStatus } = useStore();

  return (
    <div className="glass-card rounded-xl border border-white/10 bg-[#12131A] overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-xl font-bold text-white">All Orders</h2>
        <p className="text-sm text-gray-400 mt-1">{orders.length} orders total</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="text-xs uppercase bg-black/40 border-b border-white/10 text-gray-400">
            <tr>
              <th className="px-6 py-4 font-semibold">Order ID</th>
              <th className="px-6 py-4 font-semibold">Customer</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Total</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {orders.map((order) => (
              <tr key={order.orderId} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 font-mono text-xs text-gray-400">{order.orderId}</td>
                <td className="px-6 py-4">
                  <div className="font-medium text-white">{order.customerName}</div>
                  <div className="text-xs text-gray-500 mt-1">{order.email}</div>
                </td>
                <td className="px-6 py-4 text-gray-400">
                  {new Date(order.timestamp).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 font-medium text-white">{formatCurrency(order.total)}</td>
                <td className="px-6 py-4">
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.orderId, e.target.value as any)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border bg-black/40 outline-none transition-colors appearance-none cursor-pointer ${
                      order.status === 'pending' ? 'text-yellow-400 border-yellow-400/30' :
                      order.status === 'confirmed' ? 'text-blue-400 border-blue-400/30' :
                      order.status === 'shipped' ? 'text-green-400 border-green-400/30' :
                      'text-gray-400 border-gray-400/30'
                    }`}
                  >
                    <option value="pending" className="bg-black text-white">Pending</option>
                    <option value="confirmed" className="bg-black text-white">Confirmed</option>
                    <option value="shipped" className="bg-black text-white">Shipped</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-sm font-medium text-cyan-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No orders found yet.
          </div>
        )}
      </div>
    </div>
  );
}
