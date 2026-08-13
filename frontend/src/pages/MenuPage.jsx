import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { CategoryNav } from '../components/CategoryNav';
import { MenuItemCard } from '../components/MenuItemCard';
import { Coffee, ShoppingBag, Sparkles, MapPin, Zap, Flame } from 'lucide-react';
import { formatMoney } from '../utils/format';

export const MenuPage = ({ onOpenCart }) => {
  const { 
    categories, 
    menuItems, 
    loadingMenu, 
    customer, 
    setIsCustomerModalOpen, 
    totalCartCount,
    total 
  } = useOrder();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('');

  // Filter items
  const filteredItems = menuItems.filter(item => {
    // Category check
    if (selectedCategory !== 'all' && String(item.category_id) !== String(selectedCategory)) {
      return false;
    }
    // Search check
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description && item.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    // Dietary check
    if (dietaryFilter) {
      if (!item.dietary_tags || !item.dietary_tags.toLowerCase().includes(dietaryFilter.toLowerCase())) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="min-h-screen pb-28">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8 border-b border-cafeborder bg-linear-to-b from-cafehero via-cafesurface to-cafebg">
        {/* Subtle Ambient Radial Glow Spheres */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cafeamber/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          
          <div className="max-w-2xl">
            {/* Top Announcement Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cafeamber/15 border border-cafeamber/30 text-xs font-bold text-cafeamber mb-4 shadow-sm">
              <Sparkles size={14} className="text-cafeamber" />
              <span>Artisanal Single-Origin Roasts & Oven-Fresh Bakery</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-cafetext tracking-tight leading-tight">
              Order Fresh Coffee & Pastries{' '}
              <span className="bg-linear-to-r from-cafeamber via-cafewarm to-cafeamber bg-clip-text text-transparent">
                Direct to Your Table
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-base text-cafemuted leading-relaxed font-normal">
              No app download or account creation required. Select your table, choose from our crafted espresso drinks and fresh bakery, and track preparation live in real time.
            </p>

            {/* Value Props Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-cafeamber/90">
              <span className="flex items-center gap-1.5 bg-cafecard px-3 py-1.5 rounded-lg border border-cafeamber/20 shadow-sm">
                <Zap size={14} className="text-cafeamber" /> Live Prep Tracking
              </span>
              <span className="flex items-center gap-1.5 bg-cafecard px-3 py-1.5 rounded-lg border border-cafeamber/20 shadow-sm">
                <Coffee size={14} className="text-cafeamber" /> 100% Arabica Beans
              </span>
              <span className="flex items-center gap-1.5 bg-cafecard px-3 py-1.5 rounded-lg border border-cafeamber/20 shadow-sm">
                <Flame size={14} className="text-cafeamber" /> Baked Fresh Daily
              </span>
            </div>

            {/* Table Check-in Prompt */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {customer.tableNumber ? (
                <div className="flex items-center gap-3 p-3 bg-cafecard border border-cafeamber/40 rounded-xl shadow-md backdrop-blur-md">
                  <div className="w-10 h-10 rounded-lg bg-linear-to-br from-cafeamber to-amber-700 text-cafebg font-bold flex items-center justify-center shadow-sm">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[11px] text-cafeamber block uppercase tracking-wider font-bold">Ordering For Table</span>
                    <span className="text-sm font-bold text-cafetext">
                      {customer.tableNumber} <span className="text-cafeamber font-normal">({customer.name})</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setIsCustomerModalOpen(true)}
                    className="ml-3 text-xs font-bold text-cafeamber underline hover:text-cafegold transition-colors"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsCustomerModalOpen(true)}
                  className="btn-primary btn-lg"
                >
                  <MapPin size={18} /> Check in to Your Table
                </button>
              )}
            </div>
          </div>

          {/* Hero Showcase Image */}
          <div className="relative hidden md:block w-72 h-72 rounded-2xl overflow-hidden shadow-xl border border-cafeamber/30 group">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
              alt="Café Ambiance"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-linear-to-t from-cafeink via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-cafeink/90 border border-cafeamber/30 backdrop-blur-md">
              <span className="text-xs font-bold text-cafeamber block">Single-Origin Roast</span>
              <span className="text-[11px] text-cafemuted">Ethiopian Yirgacheffe • Floral & Citrus Notes</span>
            </div>
          </div>

        </div>
      </section>

      {/* Main Menu Content Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        
        {/* Category & Search Navigation */}
        <CategoryNav
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          dietaryFilter={dietaryFilter}
          onDietaryChange={setDietaryFilter}
        />

        {/* Loading skeleton or empty state */}
        {loadingMenu ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="h-72 bg-cafesurface rounded-2xl animate-pulse border border-cafeborder" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-cafesurface rounded-2xl border border-cafeborder my-6 shadow-md">
            <Coffee size={44} className="mx-auto text-cafeamber/40 mb-3" />
            <h3 className="text-xl font-bold font-serif text-cafetext">No menu items match your search</h3>
            <p className="text-xs text-cafemuted mt-1 max-w-sm mx-auto font-medium">
              Try adjusting your search terms or clearing dietary filters to explore our full menu.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setDietaryFilter('');
              }}
              className="mt-4 btn-secondary btn-sm"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
            {filteredItems.map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

      </main>

      {/* Sticky Bottom Cart Bar for Quick Access */}
      {totalCartCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-11/12 max-w-md animate-fade-in">
          <button
            onClick={onOpenCart}
            className="btn-primary btn-lg w-full justify-between rounded-xl border border-cafegold/40"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-cafebg text-cafeamber font-extrabold flex items-center justify-center text-xs border border-cafeamber/60 shadow-sm">
                {totalCartCount}
              </div>
              <span>View Cart & Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base">{formatMoney(total)}</span>
              <ShoppingBag size={18} />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
