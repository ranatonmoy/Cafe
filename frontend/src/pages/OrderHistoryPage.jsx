import React, { useState, useEffect } from 'react';
import { fetchOrders } from '../services/api';
import { OrderStatusBadge } from '../components/OrderStatusBadge';
import { useOrder } from '../context/OrderContext';
import { History, Search, Receipt, RefreshCw, Coffee } from 'lucide-react';
import { formatMoney } from '../utils/format';

export const OrderHistoryPage = () => {
  const { setInvoiceOrder } = useOrder();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrders('all');
      setOrders(data);
    } catch (err) {
      console.warn('Load history error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = orders.filter(o => {
    if (statusFilter !== 'all' && o.status.toLowerCase() !== statusFilter.toLowerCase()) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.table_number.toLowerCase().includes(q) ||
        (o.customer_phone && o.customer_phone.includes(q))
      );
    }
    return true;
  });

  const statusPillClass = (isActive) =>
    `px-3 py-1.5 rounded-xl text-xs font-bold transition-all capitalize whitespace-nowrap border ${
      isActive
        ? 'bg-cafeamber text-cafebg border-cafegold shadow-cafe-btn'
        : 'text-cafemuted border-cafeborder hover:text-cafetext hover:bg-cafeamber/10'
    }`;

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cafeamber to-amber-700 text-cafebg font-bold flex items-center justify-center shadow-cafe-btn">
            <History size={20} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-cafetext tracking-wide">
              Order History Log
            </h1>
            <p className="text-xs text-cafemuted">
              Archive of all past customer orders & printable receipts
            </p>
          </div>
        </div>

        <button
          onClick={loadOrders}
          className="btn-secondary btn-sm self-start md:self-auto"
        >
          <RefreshCw size={15} /> Refresh Log
        </button>
      </div>

      {/* Filter Controls */}
      <div className="glass-panel p-4 border border-cafeamber/30 flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-cafeamber/70" />
          <input
            type="text"
            placeholder="Search by order #, customer, or table..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-9"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {['all', 'Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={statusPillClass(statusFilter === st)}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table Log */}
      <div className="glass-panel overflow-hidden border border-cafeamber/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-cafeink border-b border-cafeborder text-[11px] font-bold text-cafeamber uppercase tracking-wider">
                <th className="p-3.5 px-4">Order #</th>
                <th className="p-3.5 px-4">Table</th>
                <th className="p-3.5 px-4">Customer</th>
                <th className="p-3.5 px-4">Items Summary</th>
                <th className="p-3.5 px-4 text-right">Total</th>
                <th className="p-3.5 px-4 text-center">Status</th>
                <th className="p-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cafeborder text-xs text-cafetext">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-cafemuted font-medium">
                    Loading history logs...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-cafedim">
                    <Coffee size={40} className="mx-auto mb-2 text-cafeamber/40" />
                    No orders found in history log.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-cafeamber/5 transition-colors">
                    <td className="p-3.5 px-4 font-mono font-bold text-cafeamber">
                      {order.order_number}
                    </td>
                    <td className="p-3.5 px-4 font-bold text-cafetext">
                      <span className="badge-table">
                        {order.table_number}
                      </span>
                    </td>
                    <td className="p-3.5 px-4">
                      <div className="font-bold text-cafetext">{order.customer_name}</div>
                      <div className="text-[10px] text-cafedim font-medium">{order.customer_phone}</div>
                    </td>
                    <td className="p-3.5 px-4 max-w-xs truncate text-cafemuted font-normal">
                      {order.items?.map(i => `${i.quantity}x ${i.item_name}`).join(', ') || 'Item details'}
                    </td>
                    <td className="p-3.5 px-4 text-right font-bold text-cafeamber text-sm">
                      {formatMoney(order.total_amount)}
                    </td>
                    <td className="p-3.5 px-4 text-center">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="p-3.5 px-4 text-right">
                      <button
                        onClick={() => setInvoiceOrder(order)}
                        className="btn-secondary btn-sm"
                      >
                        <Receipt size={13} className="text-cafeamber" /> Invoice
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
