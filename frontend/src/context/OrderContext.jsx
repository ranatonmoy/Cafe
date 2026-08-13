import React, { createContext, useContext, useState, useEffect } from 'react';
import { placeOrder as placeOrderApi, fetchMenuItems, fetchCategories } from '../services/api';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  // Customer details (saved in localStorage for persistence)
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('sillicat_customer') || localStorage.getItem('cafeflow_customer');
    return saved ? JSON.parse(saved) : { name: '', phone: '', tableNumber: '' };
  });

  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

  // Cart: Array of { id, name, price, quantity, customization, image_url, category_id }
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('sillicat_cart') || localStorage.getItem('cafeflow_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Current active placed order (for customer invoice & live tracking)
  const [activeOrder, setActiveOrder] = useState(() => {
    const saved = localStorage.getItem('sillicat_active_order') || localStorage.getItem('cafeflow_active_order');
    return saved ? JSON.parse(saved) : null;
  });

  // Invoice modal state
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  // App active view ('menu' | 'tracker' | 'barista' | 'history')
  const [currentView, setCurrentView] = useState('menu');

  // Menu items & categories
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);

  // Toast message state
  const [toast, setToast] = useState(null);

  // Save customer to localStorage
  useEffect(() => {
    if (customer.name || customer.tableNumber) {
      localStorage.setItem('sillicat_customer', JSON.stringify(customer));
    }
  }, [customer]);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('sillicat_cart', JSON.stringify(cart));
  }, [cart]);

  // Save active order to localStorage
  useEffect(() => {
    if (activeOrder) {
      localStorage.setItem('sillicat_active_order', JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem('sillicat_active_order');
    }
  }, [activeOrder]);

  // Load Menu Data on mount
  useEffect(() => {
    const loadInitialData = async () => {
      setLoadingMenu(true);
      const cats = await fetchCategories();
      const items = await fetchMenuItems();
      setCategories(cats);
      setMenuItems(items);
      setLoadingMenu(false);
    };
    loadInitialData();
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  };

  const updateCustomerInfo = (info) => {
    setCustomer(info);
    showToast(`Welcome Table ${info.tableNumber}, ${info.name}!`, 'success');
  };

  const addToCart = (item, quantity = 1, customization = '') => {
    if (!customer.tableNumber || !customer.name) {
      setIsCustomerModalOpen(true);
      showToast('Please enter your details and table number to place an order.', 'warning');
      return;
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(
        cartItem => cartItem.id === item.id && cartItem.customization === customization
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { ...item, quantity, customization }];
      }
    });

    showToast(`Added ${item.name} to cart!`, 'success');
  };

  const updateCartQuantity = (cartIndex, newQty) => {
    setCart(prev => {
      if (newQty <= 0) {
        return prev.filter((_, idx) => idx !== cartIndex);
      }
      const updated = [...prev];
      updated[cartIndex].quantity = newQty;
      return updated;
    });
  };

  const removeFromCart = (cartIndex) => {
    setCart(prev => prev.filter((_, idx) => idx !== cartIndex));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const submitOrder = async (specialNotes = '') => {
    if (!customer.name || !customer.phone || !customer.tableNumber) {
      setIsCustomerModalOpen(true);
      throw new Error('Please fill in your details first.');
    }

    if (cart.length === 0) {
      throw new Error('Your cart is empty.');
    }

    const payload = {
      customer_name: customer.name,
      customer_phone: customer.phone,
      table_number: customer.tableNumber,
      items: cart,
      special_notes: specialNotes
    };

    const newOrder = await placeOrderApi(payload);
    setActiveOrder(newOrder);
    setInvoiceOrder(newOrder);
    clearCart();
    showToast(`Order ${newOrder.order_number} placed successfully!`, 'success');
    return newOrder;
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;
  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <OrderContext.Provider value={{
      customer,
      updateCustomerInfo,
      isCustomerModalOpen,
      setIsCustomerModalOpen,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      subtotal,
      tax,
      total,
      totalCartCount,
      activeOrder,
      setActiveOrder,
      invoiceOrder,
      setInvoiceOrder,
      submitOrder,
      currentView,
      setCurrentView,
      categories,
      menuItems,
      loadingMenu,
      toast,
      showToast
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);
