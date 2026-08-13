import React from 'react';
import { useOrder } from '../context/OrderContext';
import { Coffee, ShoppingBag, User, LayoutDashboard, Clock, History, Sparkles } from 'lucide-react';

export const Navbar = ({ onOpenCart }) => {
  const { 
    customer, 
    setIsCustomerModalOpen, 
    totalCartCount, 
    currentView, 
    setCurrentView,
    activeOrder 
  } = useOrder();

  const navButtonClass = (isActive, inactiveText = 'text-cafemuted') =>
    `flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
      isActive
        ? 'bg-cafeamber text-cafebg shadow-cafe-btn'
        : `${inactiveText} hover:text-cafetext hover:bg-cafeamber/10`
    }`;

  const mobileNavClass = (isActive, inactiveText = 'text-cafemuted') =>
    `flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg transition-all ${
      isActive ? 'text-cafeamber font-bold bg-cafeamber/10' : inactiveText
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cafeborder bg-cafebg/90 backdrop-blur-xl shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentView('menu')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-linear-to-br from-cafeamber to-amber-700 p-0.5 shadow-cafe-btn group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-cafebg rounded-[10px] flex items-center justify-center text-cafeamber group-hover:bg-cafeamber group-hover:text-cafebg transition-colors duration-300">
              <Coffee size={20} className="transition-transform group-hover:rotate-12" />
            </div>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cafeamber animate-ping opacity-75" />
          </div>
          <div>
            <span className="text-xl font-bold font-serif tracking-tight text-cafetext group-hover:text-cafeamber transition-colors">
              SilliCat Cafe
            </span>
            <span className="flex items-center gap-1 text-[10px] text-cafeamber uppercase tracking-widest -mt-0.5 font-bold">
              <Sparkles size={10} /> Dhaka, Bangladesh • Artisanal Coffee
            </span>
          </div>
        </div>

        {/* View Switcher Navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 bg-cafesurface rounded-xl border border-cafeborder">
          <button
            onClick={() => setCurrentView('menu')}
            className={navButtonClass(currentView === 'menu')}
          >
            <Coffee size={15} />
            Customer Menu
          </button>

          {activeOrder && (
            <button
              onClick={() => setCurrentView('tracker')}
              className={`${navButtonClass(currentView === 'tracker', 'text-cafeamber')} relative`}
            >
              <Clock size={15} />
              Order Tracker
              <span className="w-2 h-2 rounded-full bg-cafeamber animate-ping absolute top-1 right-1" />
            </button>
          )}

          <button
            onClick={() => setCurrentView('barista')}
            className={navButtonClass(currentView === 'barista')}
          >
            <LayoutDashboard size={15} />
            Barista Dashboard
          </button>

          <button
            onClick={() => setCurrentView('history')}
            className={navButtonClass(currentView === 'history')}
          >
            <History size={15} />
            History Log
          </button>
        </nav>

        {/* Right Info & Actions */}
        <div className="flex items-center gap-3">
          {/* Table / Customer Info Badge */}
          {customer.tableNumber ? (
            <button
              onClick={() => setIsCustomerModalOpen(true)}
              className="btn-secondary btn-sm"
            >
              <User size={14} className="text-cafeamber" />
              <span className="font-bold">{customer.name}</span>
              <span className="badge-table ml-1">
                {customer.tableNumber}
              </span>
            </button>
          ) : (
            <button
              onClick={() => setIsCustomerModalOpen(true)}
              className="btn-secondary btn-sm"
            >
              <User size={14} className="text-cafeamber" />
              Set Table #
            </button>
          )}

          {/* Shopping Cart Button */}
          {currentView === 'menu' && (
            <button
              onClick={onOpenCart}
              className="relative btn-primary btn-sm"
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline">Cart</span>
              {totalCartCount > 0 && (
                <span className="ml-1 bg-cafebg text-cafeamber text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-cafeamber/60">
                  {totalCartCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-cafeborder bg-cafebg py-2 px-2 text-xs">
        <button
          onClick={() => setCurrentView('menu')}
          className={mobileNavClass(currentView === 'menu')}
        >
          <Coffee size={18} />
          Menu
        </button>
        {activeOrder && (
          <button
            onClick={() => setCurrentView('tracker')}
            className={`${mobileNavClass(currentView === 'tracker', 'text-cafeamber')} relative`}
          >
            <Clock size={18} />
            Tracker
            <span className="w-2 h-2 rounded-full bg-cafeamber animate-ping absolute top-1 right-3" />
          </button>
        )}
        <button
          onClick={() => setCurrentView('barista')}
          className={mobileNavClass(currentView === 'barista')}
        >
          <LayoutDashboard size={18} />
          Barista
        </button>
        <button
          onClick={() => setCurrentView('history')}
          className={mobileNavClass(currentView === 'history')}
        >
          <History size={18} />
          History
        </button>
      </div>
    </header>
  );
};
