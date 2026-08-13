import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, User, MapPin, Sparkles } from 'lucide-react';
import { formatMoney } from '../utils/format';

export const CartDrawer = ({ isOpen, onClose }) => {
  const { 
    cart, 
    customer, 
    setIsCustomerModalOpen, 
    updateCartQuantity, 
    clearCart,
    subtotal, 
    tax, 
    total, 
    submitOrder 
  } = useOrder();

  const [specialNotes, setSpecialNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = async () => {
    try {
      setIsSubmitting(true);
      await submitOrder(specialNotes);
      onClose();
    } catch (err) {
      // Toast handles error message
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cafesurface border-l border-cafeamber/30 flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-cafeborder flex items-center justify-between bg-cafebg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cafeamber to-amber-700 flex items-center justify-center text-cafebg font-bold shadow-cafe-btn">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h2 className="text-lg font-bold font-serif text-cafetext tracking-wide">
                  Your Order Cart
                </h2>
                <p className="text-xs text-cafemuted">Review selections before sending to barista</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="icon-btn"
              title="Close Cart"
            >
              <X size={18} />
            </button>
          </div>

          {/* Customer Table Info Bar */}
          <div className="px-6 py-3 bg-cafesurface border-b border-cafeborder flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <User size={14} className="text-cafeamber" />
              <span className="font-bold text-cafetext">{customer.name || 'Guest'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-cafeamber" />
              <span className="badge-table">
                {customer.tableNumber || 'No Table Set'}
              </span>
              <button
                onClick={() => {
                  onClose();
                  setIsCustomerModalOpen(true);
                }}
                className="text-[11px] font-bold text-cafeamber underline hover:text-cafegold ml-1"
              >
                Edit
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex flex-col gap-3.5">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <ShoppingBag size={48} className="text-cafeamber/30 mb-3" />
                <p className="text-lg font-bold font-serif text-cafetext">Your cart is empty</p>
                <p className="text-xs text-cafemuted max-w-xs mt-1 leading-relaxed">
                  Add crafted coffee, fresh pastries, or toasted paninis from our artisanal menu!
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-cafemuted border-b border-cafeborder pb-2">
                  <span className="font-bold">Selected Items ({cart.length})</span>
                  <button
                    onClick={clearCart}
                    className="text-cafeamber hover:text-cafegold flex items-center gap-1 text-[11px] font-semibold transition-colors"
                  >
                    <Trash2 size={13} /> Clear All
                  </button>
                </div>

                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="p-3 bg-cafecard border border-cafeborder rounded-xl flex gap-3 items-center shadow-md hover:border-cafeamber/40 transition-colors"
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg bg-cafeink border border-cafeamber/20"
                    />
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-cafetext font-serif">{item.name}</h4>
                      {item.customization && (
                        <p className="text-[10px] text-cafeamber/80 italic mt-0.5 font-normal">
                          Note: {item.customization}
                        </p>
                      )}
                      <p className="text-xs font-bold text-cafeamber mt-1">
                        {formatMoney(item.price * item.quantity)}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1 bg-cafeink p-1 rounded-lg border border-cafeamber/30">
                      <button
                        onClick={() => updateCartQuantity(index, item.quantity - 1)}
                        className="p-1 text-cafeamber hover:text-cafetext hover:bg-cafeamber/10 rounded-md transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-cafetext">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(index, item.quantity + 1)}
                        className="p-1 text-cafeamber hover:text-cafetext hover:bg-cafeamber/10 rounded-md transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Special Instructions */}
                <div className="mt-3">
                  <label className="block text-xs font-bold text-cafeamber uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Sparkles size={12} /> Special Order Instructions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Bring extra napkins, serve drinks extra hot..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="input-field resize-none"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 sm:p-6 border-t border-cafeborder bg-cafeink flex flex-col gap-2.5">
              <div className="flex justify-between text-xs text-cafemuted">
                <span>Subtotal</span>
                <span className="text-cafetext font-bold">{formatMoney(subtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-cafemuted">
                <span>VAT (5%)</span>
                <span className="text-cafetext font-bold">{formatMoney(tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-cafetext border-t border-cafeborder pt-2.5">
                <span>Total Amount</span>
                <span className="text-cafeamber font-extrabold text-base">{formatMoney(total)}</span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="btn-primary btn-lg w-full justify-center mt-1"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="animate-spin" size={16} /> Transmitting Order...
                  </span>
                ) : (
                  <>
                    Confirm & Send to Barista <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
