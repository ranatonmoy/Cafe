import React from 'react';
import { Clock, User, Phone, Play, CheckCircle, CheckCheck, XCircle, AlertCircle } from 'lucide-react';
import { OrderStatusBadge } from './OrderStatusBadge';
import { formatMoney } from '../utils/format';

export const OrderCard = ({ order, onStatusUpdate }) => {
  const formatTime = (iso) => {
    if (!iso) return '';
    const date = new Date(iso);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getElapsedTime = (iso) => {
    if (!iso) return '';
    const diffMins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (diffMins < 1) return 'Just now';
    return `${diffMins}m ago`;
  };

  const getBorderClass = (status) => {
    switch (status) {
      case 'Pending': return 'border-l-4 border-l-cafeamber';
      case 'Preparing': return 'border-l-4 border-l-cafegold';
      case 'Ready': return 'border-l-4 border-l-emerald-500';
      default: return 'border-l-4 border-l-cafeborder';
    }
  };

  return (
    <div className={`glass-card p-4 sm:p-5 flex flex-col justify-between border border-cafeborder hover:border-cafeamber/50 ${getBorderClass(order.status)}`}>
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between border-b border-cafeborder pb-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-cafeamber">
                {order.order_number}
              </span>
              <OrderStatusBadge status={order.status} />
            </div>
            <div className="flex items-center gap-3 text-xs text-cafemuted mt-1">
              <span className="flex items-center gap-1 font-medium">
                <Clock size={12} className="text-cafeamber" /> {formatTime(order.created_at)} ({getElapsedTime(order.created_at)})
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-cafeamber/80 uppercase font-bold block">Table</span>
            <span className="badge-table">
              {order.table_number}
            </span>
          </div>
        </div>

        {/* Customer Details */}
        <div className="flex items-center justify-between text-xs text-cafemuted mb-3 bg-cafeink p-2.5 rounded-lg border border-cafeamber/20">
          <span className="flex items-center gap-1.5 font-bold text-cafetext">
            <User size={13} className="text-cafeamber" /> {order.customer_name}
          </span>
          <span className="flex items-center gap-1 text-cafemuted text-[11px] font-medium">
            <Phone size={12} /> {order.customer_phone}
          </span>
        </div>

        {/* Ordered Items */}
        <div className="space-y-2 mb-3.5">
          <span className="text-[10px] font-bold text-cafeamber uppercase tracking-wider block">
            Items ({order.items?.length || 0}):
          </span>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 scrollbar-none">
            {order.items && order.items.map((item, idx) => (
              <div 
                key={idx}
                className="flex items-start justify-between text-xs bg-cafecard p-2 rounded-lg border border-cafeborder"
              >
                <div className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded bg-cafeamber/20 text-cafeamber font-bold flex items-center justify-center text-[11px] border border-cafeamber/30">
                    {item.quantity}x
                  </span>
                  <div>
                    <span className="font-semibold text-cafetext">{item.item_name}</span>
                    {item.customization && (
                      <p className="text-[10px] text-cafeamber/80 italic font-normal">
                        Note: {item.customization}
                      </p>
                    )}
                  </div>
                </div>
                <span className="text-xs font-bold text-cafeamber">
                  {formatMoney(parseFloat(item.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Special Notes */}
        {order.special_notes && (
          <div className="mb-3.5 p-2.5 bg-cafeamber/10 border border-cafeamber/30 rounded-lg text-cafewarm text-xs flex items-start gap-1.5">
            <AlertCircle size={14} className="mt-0.5 text-cafeamber flex-shrink-0" />
            <span className="font-normal">{order.special_notes}</span>
          </div>
        )}
      </div>

      {/* Action Workflow Buttons */}
      <div className="pt-3 border-t border-cafeborder flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-cafeamber">
          {formatMoney(order.total_amount)}
        </span>

        <div className="flex items-center gap-1.5">
          {order.status === 'Pending' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'Preparing')}
              className="btn-primary btn-sm"
            >
              <Play size={13} /> Start Prep
            </button>
          )}

          {order.status === 'Preparing' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'Ready')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400 bg-emerald-500 px-3 py-1.5 text-xs font-bold text-cafebg shadow-cafe-btn transition-all duration-200 hover:-translate-y-px hover:bg-emerald-400 active:scale-[0.98]"
            >
              <CheckCircle size={13} /> Mark Ready
            </button>
          )}

          {order.status === 'Ready' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'Completed')}
              className="btn-secondary btn-sm"
            >
              <CheckCheck size={13} /> Complete Order
            </button>
          )}

          {order.status !== 'Completed' && order.status !== 'Cancelled' && (
            <button
              onClick={() => onStatusUpdate(order.id, 'Cancelled')}
              className="btn-danger"
              title="Cancel Order"
            >
              <XCircle size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
