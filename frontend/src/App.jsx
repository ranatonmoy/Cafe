import React, { useState } from 'react';
import { OrderProvider, useOrder } from './context/OrderContext';
import { Navbar } from './components/Navbar';
import { CustomerModal } from './components/CustomerModal';
import { CartDrawer } from './components/CartDrawer';
import { InvoiceModal } from './components/InvoiceModal';
import { Toast } from './components/Toast';

import { MenuPage } from './pages/MenuPage';
import { CustomerOrderTracker } from './pages/CustomerOrderTracker';
import { BaristaDashboard } from './pages/BaristaDashboard';
import { OrderHistoryPage } from './pages/OrderHistoryPage';

function AppContent() {
  const { 
    currentView, 
    isCustomerModalOpen, 
    setIsCustomerModalOpen,
    invoiceOrder,
    setInvoiceOrder,
    toast,
    showToast
  } = useOrder();

  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cafebg text-cafetext">
      
      {/* Navigation Header */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      {/* Main View Router */}
      {currentView === 'menu' && <MenuPage onOpenCart={() => setIsCartOpen(true)} />}
      {currentView === 'tracker' && <CustomerOrderTracker />}
      {currentView === 'barista' && <BaristaDashboard />}
      {currentView === 'history' && <OrderHistoryPage />}

      {/* Slide-out Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Table Check-in / Customer Info Modal */}
      <CustomerModal 
        isOpen={isCustomerModalOpen} 
        onClose={() => setIsCustomerModalOpen(false)} 
      />

      {/* Printable Digital Invoice Receipt Modal */}
      <InvoiceModal 
        order={invoiceOrder} 
        onClose={() => setInvoiceOrder(null)} 
      />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => showToast(null)} />

    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <AppContent />
    </OrderProvider>
  );
}
