import React, { useState, useEffect, useRef } from 'react';
import { fetchOrders, updateOrderStatus, fetchStats } from '../services/api';
import { OrderCard } from '../components/OrderCard';
import {
  LayoutDashboard,
  Clock,
  Flame,
  CheckCircle,
  DollarSign,
  Volume2,
  VolumeX,
  RefreshCw,
  Search,
  Columns,
  List,
  Coffee,
  Database
} from 'lucide-react';
import { formatMoney } from '../utils/format';

export const BaristaDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingCount: 0,
    preparingCount: 0,
    readyCount: 0,
    completedCount: 0,
    totalRevenue: 0,
    isUsingFallback: false
  });
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [audioEnabled, setAudioEnabled] = useState(true);

  const prevOrderCountRef = useRef(0);

  const loadData = async () => {
    try {
      const data = await fetchOrders('all');
      setOrders(data);

      const s = await fetchStats();
      setStats(s);

      // Play audio chime if new order arrives
      const activeCount = data.filter(o => o.status === 'Pending').length;
      if (audioEnabled && activeCount > prevOrderCountRef.current && prevOrderCountRef.current !== 0) {
        playChime();
      }
      prevOrderCountRef.current = activeCount;
    } catch (err) {
      console.warn('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 3000); // 3 second polling
    return () => clearInterval(interval);
  }, [audioEnabled]);

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) { }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    // Optimistic UI update
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    await updateOrderStatus(orderId, newStatus);
    loadData();
  };

  // Filter orders
  const filteredOrders = orders.filter(o => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      o.order_number.toLowerCase().includes(q) ||
      o.customer_name.toLowerCase().includes(q) ||
      o.table_number.toLowerCase().includes(q)
    );
  });

  const pendingOrders = filteredOrders.filter(o => o.status === 'Pending');
  const preparingOrders = filteredOrders.filter(o => o.status === 'Preparing');
  const readyOrders = filteredOrders.filter(o => o.status === 'Ready');

  const viewToggleClass = (isActive) =>
    `flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
      isActive ? 'bg-cafeamber text-cafebg shadow-sm' : 'text-cafemuted hover:text-cafetext'
    }`;

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Top Banner & Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cafeamber to-amber-700 text-cafebg font-bold flex items-center justify-center shadow-cafe-btn">
              <LayoutDashboard size={20} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold font-serif text-cafetext tracking-wide">
                Barista Live Command Center
              </h1>
              <p className="text-xs text-cafemuted">
                Real-time kitchen order preparation flow & queue control
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Audio Chime Toggle */}
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="btn-secondary btn-sm"
            title="Toggle new order sound notification"
          >
            {audioEnabled ? <Volume2 size={15} className="text-cafeamber" /> : <VolumeX size={15} className="text-cafedim" />}
            <span className={audioEnabled ? 'hidden sm:inline text-cafeamber' : 'hidden sm:inline'}>{audioEnabled ? 'Chime Active' : 'Muted'}</span>
          </button>

          {/* View Mode Toggle */}
          <div className="flex items-center p-1 bg-cafesurface rounded-xl border border-cafeamber/30">
            <button
              onClick={() => setViewMode('kanban')}
              className={viewToggleClass(viewMode === 'kanban')}
            >
              <Columns size={14} /> Kanban
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={viewToggleClass(viewMode === 'list')}
            >
              <List size={14} /> List View
            </button>
          </div>

          <button
            onClick={loadData}
            className="icon-btn border border-cafeamber/30 bg-cafesurface"
            title="Refresh Orders"
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>

      {/* Metrics Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="glass-panel p-4 sm:p-5 border-l-4 border-l-cafeamber">
          <div className="flex items-center justify-between text-cafeamber mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Pending</span>
            <Clock size={16} className="text-cafeamber" />
          </div>
          <span className="text-3xl font-extrabold text-cafetext">{stats.pendingCount}</span>
          <span className="text-[10px] text-cafedim block mt-0.5 font-medium">Orders in queue</span>
        </div>

        <div className="glass-panel p-4 sm:p-5 border-l-4 border-l-cafegold">
          <div className="flex items-center justify-between text-cafeamber mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Preparing</span>
            <Flame size={16} className="text-cafeamber animate-pulse" />
          </div>
          <span className="text-3xl font-extrabold text-cafetext">{stats.preparingCount}</span>
          <span className="text-[10px] text-cafedim block mt-0.5 font-medium">Currently crafting</span>
        </div>

        <div className="glass-panel p-4 sm:p-5 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between text-emerald-400 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Ready</span>
            <CheckCircle size={16} className="text-emerald-400" />
          </div>
          <span className="text-3xl font-extrabold text-cafetext">{stats.readyCount}</span>
          <span className="text-[10px] text-cafedim block mt-0.5 font-medium">Awaiting server</span>
        </div>

        <div className="glass-panel p-4 sm:p-5 border-l-4 border-l-cafewarm">
          <div className="flex items-center justify-between text-cafeamber mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Today's Revenue</span>
            <DollarSign size={16} className="text-cafeamber" />
          </div>
          <span className="text-3xl font-extrabold text-cafeamber">
            {formatMoney(stats.totalRevenue)}
          </span>
          <span className="text-[10px] text-cafedim block mt-0.5 font-medium">{stats.totalOrders} Total Orders</span>
        </div>
      </div>

      {/* Search & Engine Info Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-cafeamber/70" />
          <input
            type="text"
            placeholder="Search by order #, table, or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-9"
          />
        </div>

        <div className="flex items-center gap-2 text-[11px] text-cafeamber bg-cafesurface px-3 py-1.5 rounded-xl border border-cafeamber/30 shadow-sm">
          <Database size={14} className="text-cafeamber" />
          <span className="font-bold">Storage Engine:</span>
          <span className="font-extrabold text-cafeamber">
            {stats.isUsingFallback ? 'High-Reliability Store' : 'MySQL Connected'}
          </span>
        </div>
      </div>

      {/* View Mode 1: KANBAN BOARD */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Column 1: Pending */}
          <div className="glass-panel p-4 border border-cafeamber/30 flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between pb-3 border-b border-cafeborder mb-4">
              <span className="font-bold text-sm text-cafeamber flex items-center gap-2 font-serif">
                <Clock size={16} className="text-cafeamber" /> Pending Orders ({pendingOrders.length})
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-cafeamber animate-ping" />
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto pr-1 scrollbar-none">
              {pendingOrders.length === 0 ? (
                <div className="text-center py-16 text-cafedim text-xs font-medium">
                  No pending orders in queue
                </div>
              ) : (
                pendingOrders.map(order => (
                  <OrderCard key={order.id} order={order} onStatusUpdate={handleStatusUpdate} />
                ))
              )}
            </div>
          </div>

          {/* Column 2: Preparing */}
          <div className="glass-panel p-4 border border-cafeamber/40 flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between pb-3 border-b border-cafeborder mb-4">
              <span className="font-bold text-sm text-cafeamber flex items-center gap-2 font-serif">
                <Flame size={16} className="text-cafeamber" /> In Prep ({preparingOrders.length})
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-cafeamber animate-pulse" />
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto pr-1 scrollbar-none">
              {preparingOrders.length === 0 ? (
                <div className="text-center py-16 text-cafedim text-xs font-medium">
                  No orders currently in preparation
                </div>
              ) : (
                preparingOrders.map(order => (
                  <OrderCard key={order.id} order={order} onStatusUpdate={handleStatusUpdate} />
                ))
              )}
            </div>
          </div>

          {/* Column 3: Ready for Table */}
          <div className="glass-panel p-4 border border-emerald-500/40 flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-900/30 mb-4">
              <span className="font-bold text-sm text-emerald-300 flex items-center gap-2 font-serif">
                <CheckCircle size={16} className="text-emerald-400" /> Ready for Table ({readyOrders.length})
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto pr-1 scrollbar-none">
              {readyOrders.length === 0 ? (
                <div className="text-center py-16 text-cafedim text-xs font-medium">
                  No orders ready for pickup
                </div>
              ) : (
                readyOrders.map(order => (
                  <OrderCard key={order.id} order={order} onStatusUpdate={handleStatusUpdate} />
                ))
              )}
            </div>
          </div>

        </div>
      ) : (
        /* View Mode 2: LIST VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOrders.length === 0 ? (
            <div className="col-span-full text-center py-20 text-cafedim">
              <Coffee size={44} className="mx-auto mb-3 text-cafeamber/40" />
              No matching orders found.
            </div>
          ) : (
            filteredOrders.map(order => (
              <OrderCard key={order.id} order={order} onStatusUpdate={handleStatusUpdate} />
            ))
          )}
        </div>
      )}

    </div>
  );
};
