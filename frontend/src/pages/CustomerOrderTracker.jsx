import React, { useEffect, useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { fetchOrders } from '../services/api';
import { Clock, Flame, CheckCircle, Coffee, MapPin, Receipt, ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';
import { OrderStatusBadge } from '../components/OrderStatusBadge';
import { formatMoney } from '../utils/format';

export const CustomerOrderTracker = () => {
  const { activeOrder, setActiveOrder, setInvoiceOrder, setCurrentView } = useOrder();
  const [order, setOrder] = useState(activeOrder);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Poll backend for real-time status update every 4 seconds
  useEffect(() => {
    if (!activeOrder?.id) return;

    const pollStatus = async () => {
      try {
        const orders = await fetchOrders('all');
        const updated = orders.find(o => String(o.id) === String(activeOrder.id) || o.order_number === activeOrder.order_number);
        if (updated) {
          setOrder(updated);
          setActiveOrder(updated);
        }
      } catch (err) {
        console.warn('Poll status error:', err);
      }
    };

    pollStatus();
    const interval = setInterval(pollStatus, 4000);
    return () => clearInterval(interval);
  }, [activeOrder?.id, activeOrder?.order_number]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      const orders = await fetchOrders('all');
      const updated = orders.find(o => String(o.id) === String(activeOrder?.id) || o.order_number === activeOrder?.order_number);
      if (updated) {
        setOrder(updated);
        setActiveOrder(updated);
      }
    } catch (e) {}
    setTimeout(() => setIsRefreshing(false), 600);
  };

  if (!order) {
    return (
      <div className="min-h-screen max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="glass-panel p-8 sm:p-10 rounded-2xl max-w-md mx-auto border border-cafeamber/30">
          <Coffee size={48} className="mx-auto text-cafeamber/40 mb-3" />
          <h2 className="text-2xl font-bold font-serif text-cafetext">No Active Order Found</h2>
          <p className="text-xs text-cafemuted mt-2 mb-6 leading-relaxed font-normal">
            You don't have an active order currently in preparation. Select items from our menu to place a live table order!
          </p>
          <button
            onClick={() => setCurrentView('menu')}
            className="btn-primary btn-md mx-auto"
          >
            <ArrowLeft size={15} /> Explore Menu
          </button>
        </div>
      </div>
    );
  }

  const steps = [
    { key: 'Pending', label: 'Order Received', desc: 'Queued for barista', icon: Clock },
    { key: 'Preparing', label: 'Preparing', desc: 'Barista is crafting your order', icon: Flame },
    { key: 'Ready', label: 'Ready!', desc: 'Being served to your table', icon: CheckCircle },
    { key: 'Completed', label: 'Completed', desc: 'Enjoy your meal!', icon: Coffee }
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case 'Pending': return 0;
      case 'Preparing': return 1;
      case 'Ready': return 2;
      case 'Completed': return 3;
      default: return 0;
    }
  };

  const currentStepIdx = getStepIndex(order.status);

  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentView('menu')}
          className="btn-secondary btn-sm"
        >
          <ArrowLeft size={15} /> Back to Menu
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleManualRefresh}
            className="icon-btn border border-cafeamber/30 bg-cafecard"
            title="Refresh Status"
          >
            <RefreshCw size={15} className={isRefreshing ? 'animate-spin text-cafeamber' : ''} />
          </button>
          <button
            onClick={() => setInvoiceOrder(order)}
            className="btn-secondary btn-sm"
          >
            <Receipt size={15} /> Digital Receipt
          </button>
        </div>
      </div>

      {/* Main Order Status Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cafeamber/30 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cafeamber/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cafeborder pb-5 mb-6 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl sm:text-3xl font-bold font-serif text-cafetext tracking-wide">
                Live Order Tracker
              </h1>
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="text-xs text-cafemuted">
              Order <span className="font-mono font-bold text-cafeamber">{order.order_number}</span> placed for Table{' '}
              <span className="badge-table">{order.table_number}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 bg-cafeink px-3.5 py-2.5 rounded-xl border border-cafeamber/30 shadow-sm">
            <MapPin size={18} className="text-cafeamber" />
            <div>
              <span className="text-[10px] text-cafeamber/80 block uppercase font-bold">Customer Name</span>
              <span className="text-xs font-bold text-cafetext">{order.customer_name}</span>
            </div>
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="relative mb-10 py-2">
          {/* Connecting Line */}
          <div className="absolute top-8 left-8 right-8 h-1 bg-cafecard rounded-full -z-0">
            <div 
              className="h-full bg-cafeamber rounded-full transition-all duration-500 shadow-sm shadow-cafeamber/30"
              style={{ width: `${(currentStepIdx / 3) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-4 relative z-10 text-center">
            {steps.map((step, index) => {
              const IconComp = step.icon;
              const isPassed = index <= currentStepIdx;
              const isCurrent = index === currentStepIdx;

              return (
                <div key={step.key} className="flex flex-col items-center">
                  <div 
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 border ${
                      isCurrent
                        ? 'bg-cafeamber text-cafebg border-cafegold shadow-cafe-btn scale-105 animate-pulse'
                        : isPassed
                        ? 'bg-cafeamber/20 text-cafeamber border-cafeamber/40'
                        : 'bg-cafesurface text-cafedim border-cafeborder'
                    }`}
                  >
                    <IconComp size={20} />
                  </div>

                  <span className={`text-xs font-bold mt-2.5 block ${isPassed ? 'text-cafetext' : 'text-cafedim'}`}>
                    {step.label}
                  </span>

                  <span className="text-[10px] text-cafemuted hidden sm:block mt-0.5 max-w-[100px] leading-tight font-medium">
                    {step.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Status Notification Alert */}
        {order.status === 'Ready' && (
          <div className="p-4 bg-linear-to-r from-cafeamber/20 via-cafeamber/10 to-transparent border border-cafeamber/50 rounded-xl text-center shadow-lg animate-bounce-short mb-6">
            <span className="text-sm font-bold text-cafeamber block flex items-center justify-center gap-2">
              <Sparkles size={18} className="text-cafeamber" /> Your order is Ready!
            </span>
            <span className="text-xs text-cafewarm mt-0.5 block font-medium">
              Our barista is serving your order to Table {order.table_number}. Please enjoy your artisanal café selection!
            </span>
          </div>
        )}

        {/* Order Details Breakdown */}
        <div className="bg-cafeink rounded-xl p-5 border border-cafeamber/20">
          <h3 className="text-xs font-bold text-cafeamber uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Sparkles size={13} /> Itemized Order Summary
          </h3>
          <div className="space-y-2.5 divide-y divide-cafeborder">
            {order.items && order.items.map((item, i) => (
              <div key={i} className="pt-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-cafetext">{item.quantity}x {item.item_name}</span>
                  {item.customization && (
                    <span className="text-[11px] text-cafeamber/80 block italic mt-0.5 font-normal">
                      Note: {item.customization}
                    </span>
                  )}
                </div>
                <span className="font-bold text-cafeamber">
                  {formatMoney(parseFloat(item.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-cafeamber/30 flex justify-between text-xs font-bold text-cafetext">
            <span>Total Paid Amount</span>
            <span className="text-cafeamber text-sm font-extrabold">{formatMoney(order.total_amount)}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
