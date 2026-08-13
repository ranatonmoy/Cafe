import React, { useState, useEffect } from 'react';
import { useOrder } from '../context/OrderContext';
import { User, Phone, MapPin, Coffee, ArrowRight, X } from 'lucide-react';

const tablePresets = [
  'Table 01', 'Table 02', 'Table 03', 'Table 04',
  'Table 05', 'Table 06', 'Table 07', 'Table 08',
  'VIP Lounge', 'Counter', 'Patio 01'
];

export const CustomerModal = ({ isOpen, onClose }) => {
  const { customer, updateCustomerInfo } = useOrder();
  const [name, setName] = useState(customer.name || '');
  const [phone, setPhone] = useState(customer.phone || '');
  const [tableNumber, setTableNumber] = useState(customer.tableNumber || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setName(customer.name || '');
    setPhone(customer.phone || '');
    setTableNumber(customer.tableNumber || '');
  }, [customer, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }
    if (!tableNumber.trim()) {
      setError('Please enter your table number.');
      return;
    }

    setError('');
    updateCustomerInfo({
      name: name.trim(),
      phone: phone.trim(),
      tableNumber: tableNumber.trim()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-cafesurface border border-cafeamber/30 rounded-2xl p-6 sm:p-7 shadow-2xl shadow-cafeamber/10">
        {/* Close Button if info exists */}
        {customer.name && (
          <button 
            onClick={onClose}
            className="icon-btn absolute top-4 right-4"
          >
            <X size={18} />
          </button>
        )}

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cafeamber to-amber-700 flex items-center justify-center text-cafebg font-bold shadow-cafe-btn">
            <Coffee size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif text-cafetext tracking-wide">
              Table Check-in
            </h2>
            <p className="text-xs text-cafemuted">
              Order directly to your table without creating an account
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-950/50 border border-rose-500/40 rounded-xl text-rose-200 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-cafeamber uppercase tracking-wider mb-1.5">
              Your Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-cafeamber/70" size={16} />
              <input
                type="text"
                placeholder="e.g. Rahim Uddin"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field pl-9"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-cafeamber uppercase tracking-wider mb-1.5">
              Phone Number *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 text-cafeamber/70" size={16} />
              <input
                type="tel"
                placeholder="+880 1XXX-XXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field pl-9"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-cafeamber uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Table Number *</span>
              <span className="text-[10px] text-cafeamber/70 lowercase font-medium">Select or type below</span>
            </label>

            {/* Quick Table Presets */}
            <div className="grid grid-cols-4 gap-1.5 mb-2.5">
              {tablePresets.map(preset => {
                const isSelected = tableNumber === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTableNumber(preset)}
                    className={`py-1.5 px-1 rounded-lg text-[11px] font-bold border transition-all text-center truncate ${
                      isSelected
                        ? 'bg-cafeamber text-cafebg border-cafegold shadow-sm'
                        : 'bg-cafeamber/10 text-cafemuted border-cafeamber/20 hover:bg-cafeamber/20 hover:text-cafetext'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-cafeamber/70" size={16} />
              <input
                type="text"
                placeholder="e.g. Table 04 or Counter"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="input-field pl-9"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary btn-lg w-full justify-center mt-1"
          >
            Save & Continue to Menu <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
