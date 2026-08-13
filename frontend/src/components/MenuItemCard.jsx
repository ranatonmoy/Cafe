import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { Plus, Clock, MessageSquare, Check, Sparkles } from 'lucide-react';

const dietaryTagStyles = {
  'bestseller': 'bg-cafeamber/20 text-cafeamber border-cafeamber/40',
  'vegan': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  'gluten-free': 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  'superfood': 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  'vegetarian': 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  'dairy free option': 'bg-teal-500/20 text-teal-300 border-teal-500/40'
};

const customizationPresets = [
  'Oat Milk',
  'Almond Milk',
  'Extra Shot (+ ৳80)',
  'Less Sweet (50%)',
  'Extra Hot',
  'Decaf',
  'Ice on Side',
  'Whipped Cream'
];

export const MenuItemCard = ({ item }) => {
  const { addToCart } = useOrder();
  const [customization, setCustomization] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const tags = item.dietary_tags ? item.dietary_tags.split(',').filter(Boolean) : [];

  const handleAdd = () => {
    addToCart(item, 1, customization);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1400);
    setShowCustomModal(false);
  };

  const togglePresetChip = (chipText) => {
    if (customization.includes(chipText)) {
      setCustomization(
        customization
          .split(',')
          .map(s => s.trim())
          .filter(s => s !== chipText)
          .join(', ')
      );
    } else {
      setCustomization(prev => (prev ? `${prev}, ${chipText}` : chipText));
    }
  };

  return (
    <div className="glass-card group relative flex flex-col justify-between overflow-hidden border border-cafeborder hover:border-cafeamber/50">
      
      <div>
        {/* Card Image Container */}
        <div className="relative h-52 w-full overflow-hidden bg-cafebg">
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-linear-to-t from-cafesurface via-transparent to-transparent opacity-90" />

          {/* Steam particle animation effect for coffee items */}
          {item.category_id === 1 && (
            <div className="absolute top-3 right-4 flex gap-1 pointer-events-none opacity-80">
              <span className="w-1 h-3 bg-cafegold/50 rounded-full animate-steam-1 blur-[1px]" />
              <span className="w-1 h-4 bg-cafegold/60 rounded-full animate-steam-2 blur-[1px]" />
            </div>
          )}

          {/* Prep Time Tag */}
          <div className="absolute top-3 left-3 bg-cafebg/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-cafewarm border border-cafeamber/30 flex items-center gap-1.5 shadow-md">
            <Clock size={12} className="text-cafeamber" />
            {item.prep_time_mins || 4} mins prep
          </div>

          {/* Price Tag */}
          <div className="absolute bottom-3 right-3 bg-cafeamber text-cafebg px-3 py-1 rounded-xl text-sm font-extrabold shadow-md border border-cafegold">
            ৳{parseFloat(item.price).toFixed(2)}
          </div>
        </div>

        {/* Card Details */}
        <div className="p-4 sm:p-5">
          {/* Dietary Badges */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {tags.map(t => {
                const lower = t.trim().toLowerCase();
                const styleClass = dietaryTagStyles[lower] || 'bg-cafeamber/15 text-cafeamber border-cafeamber/30';
                return (
                  <span 
                    key={t}
                    className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${styleClass}`}
                  >
                    {t.trim()}
                  </span>
                );
              })}
            </div>
          )}

          <h3 className="text-lg font-bold text-cafetext group-hover:text-cafeamber transition-colors font-serif tracking-tight leading-snug">
            {item.name}
          </h3>

          <p className="text-xs text-cafemuted line-clamp-2 mt-1.5 leading-relaxed font-normal">
            {item.description}
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-4 sm:p-5 pt-0 flex items-center justify-between gap-2 mt-1">
        <button
          onClick={() => setShowCustomModal(!showCustomModal)}
          className="btn-secondary btn-sm"
          title="Add customization note"
        >
          <MessageSquare size={14} className="text-cafeamber" />
          <span className={customization ? 'text-cafeamber' : ''}>
            {customization ? 'Customized' : 'Customize'}
          </span>
        </button>

        {addedAnimation ? (
          <button
            disabled
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-500 px-3 py-1.5 text-xs font-bold text-cafebg shadow-cafe-btn transition-all duration-200"
          >
            <Check size={15} /> Added!
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className="btn-primary btn-sm"
          >
            <Plus size={15} /> Add to Order
          </button>
        )}
      </div>

      {/* Customization Dropdown Panel */}
      {showCustomModal && (
        <div className="p-4 bg-cafesurface border-t border-cafeamber/30 animate-fade-in text-xs backdrop-blur-xl">
          <label className="block text-[11px] font-bold text-cafeamber uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles size={13} className="text-cafeamber" /> Custom Milk & Prep Preferences:
            </span>
            {customization && (
              <button
                type="button"
                onClick={() => setCustomization('')}
                className="text-[10px] text-cafeamber/80 hover:text-cafegold underline font-semibold"
              >
                Clear
              </button>
            )}
          </label>
          
          {/* Quick Preset Chips */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {customizationPresets.map(preset => {
              const active = customization.includes(preset);
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => togglePresetChip(preset)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all ${
                    active
                      ? 'bg-cafeamber text-cafebg border-cafegold shadow-sm'
                      : 'bg-cafeamber/10 text-cafemuted border-cafeamber/25 hover:bg-cafeamber/20 hover:text-cafetext'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            placeholder="Custom instructions (e.g. Extra hot, syrup on side)..."
            value={customization}
            onChange={(e) => setCustomization(e.target.value)}
            className="input-field mb-2"
          />

          <div className="flex justify-end">
            <button
              onClick={() => setShowCustomModal(false)}
              className="btn-secondary btn-sm"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
