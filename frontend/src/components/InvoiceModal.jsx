import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useOrder } from '../context/OrderContext';
import { CheckCircle2, Printer, X, Coffee, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { OrderStatusBadge } from './OrderStatusBadge';
import { formatMoney } from '../utils/format';

export const InvoiceModal = ({ order, onClose }) => {
  const { setCurrentView } = useOrder();

  useEffect(() => {
    if (order) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [order]);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleGoToTracker = () => {
    onClose();
    setCurrentView('tracker');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-cafesurface border border-cafeamber/30 rounded-2xl overflow-hidden shadow-2xl shadow-cafeamber/20 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-4 px-6 bg-cafeink border-b border-cafeborder flex items-center justify-between no-print">
          <div className="flex items-center gap-2 text-cafeamber font-bold text-sm">
            <CheckCircle2 size={18} className="text-cafeamber" />
            <span>Order Receipt</span>
          </div>
          <button onClick={onClose} className="icon-btn">
            <X size={18} />
          </button>
        </div>

        {/* Invoice Printable Content */}
        <div id="printable-invoice" className="p-6 overflow-y-auto flex-1 text-xs">
          
          {/* Café Header */}
          <div className="text-center pb-5 border-b border-cafeborder mb-5">
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-cafeamber to-amber-700 text-cafebg font-bold mx-auto flex items-center justify-center mb-2.5 shadow-cafe-btn">
              <Coffee size={24} />
            </div>
            <h1 className="text-2xl font-bold font-serif text-cafetext tracking-wide">SilliCat Cafe</h1>
            <p className="text-[11px] font-extrabold text-cafeamber uppercase tracking-widest mt-0.5">Artisanal Café & Bakery</p>
            <p className="text-[10px] text-cafemuted mt-1">House 42, Road 11, Banani, Dhaka 1213, Bangladesh</p>
            <p className="text-[10px] text-cafemuted">Hotline: +880 1712-345678</p>
            <div className="mt-3 inline-block">
              <OrderStatusBadge status={order.status} />
            </div>
          </div>

          {/* Metadata Block */}
          <div className="grid grid-cols-2 gap-3 p-3.5 bg-cafeink rounded-xl border border-cafeamber/20 mb-5">
            <div>
              <span className="text-[10px] uppercase font-bold text-cafeamber/80 block">Order Number</span>
              <span className="font-mono text-sm font-bold text-cafetext">{order.order_number}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-cafeamber/80 block">Table Location</span>
              <span className="font-bold text-cafeamber flex items-center gap-1">
                <MapPin size={13} className="text-cafeamber" /> {order.table_number}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-cafeamber/80 block">Customer Name</span>
              <span className="font-bold text-cafetext">{order.customer_name}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-cafeamber/80 block">Date & Time</span>
              <span className="text-cafemuted flex items-center gap-1 font-bold">
                <Calendar size={12} className="text-cafeamber" /> {new Date(order.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="mb-5">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-cafeborder text-cafeamber text-[11px] uppercase font-bold tracking-wider">
                  <th className="py-2">Item</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Price</th>
                  <th className="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cafeborder text-cafetext">
                {order.items && order.items.map((item, idx) => (
                  <tr key={idx} className="py-2">
                    <td className="py-2 pr-2">
                      <div className="font-bold text-cafetext">{item.item_name}</div>
                      {item.customization && (
                        <div className="text-[10px] text-cafeamber/80 italic font-normal">Note: {item.customization}</div>
                      )}
                    </td>
                    <td className="py-2 text-center font-bold text-cafeamber">{item.quantity}</td>
                    <td className="py-2 text-right text-cafemuted">{formatMoney(item.price)}</td>
                    <td className="py-2 text-right font-bold text-cafeamber">{formatMoney(parseFloat(item.price) * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Special Notes */}
          {order.special_notes && (
            <div className="p-3 bg-cafecard rounded-xl border border-cafeamber/20 mb-5 text-[11px]">
              <span className="font-bold text-cafeamber block mb-0.5">Order Instructions:</span>
              <p className="text-cafemuted italic">{order.special_notes}</p>
            </div>
          )}

          {/* Financial Totals */}
          <div className="space-y-1.5 border-t border-cafeborder pt-3.5 text-xs text-cafemuted">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="text-cafetext font-bold">{formatMoney(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>VAT (5%):</span>
              <span className="text-cafetext font-bold">{formatMoney(order.tax)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-cafetext border-t border-cafeborder pt-2.5">
              <span>Grand Total:</span>
              <span className="text-cafeamber font-extrabold text-base">{formatMoney(order.total_amount)}</span>
            </div>
          </div>

          <div className="mt-5 text-center text-[10px] text-cafedim border-t border-dashed border-cafeborder pt-3 font-normal">
            Thank you for dining with us! Our barista will bring your order directly to {order.table_number}.
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 px-6 bg-cafeink border-t border-cafeborder flex items-center justify-between gap-3 no-print">
          <button
            onClick={handlePrint}
            className="btn-secondary btn-sm"
          >
            <Printer size={15} /> Print Receipt
          </button>
          <button
            onClick={handleGoToTracker}
            className="btn-primary btn-sm"
          >
            Track Live Order <ArrowRight size={15} />
          </button>
        </div>

      </div>
    </div>
  );
};
