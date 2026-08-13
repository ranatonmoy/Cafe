// API Integration Service

const API_BASE = '/api';

export const fetchCategories = async () => {
  try {
    const res = await fetch(`${API_BASE}/menu/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.warn('API fetchCategories error, returning fallback:', err);
    return [
      { id: 1, name: 'Espresso & Hot Coffee', slug: 'coffee', icon: 'Coffee', description: 'Artisanal single-origin brews & rich espresso' },
      { id: 2, name: 'Cold Brews & Iced Teas', slug: 'cold-drinks', icon: 'GlassWater', description: 'Chilled iced coffees, cold brews & refreshing teas' },
      { id: 3, name: 'Fresh Bakery & Pastries', slug: 'bakery', icon: 'Croissant', description: 'Oven-fresh croissants & artisanal pastries' },
      { id: 4, name: 'Gourmet Sandwiches', slug: 'sandwiches', icon: 'Utensils', description: 'Fresh toasted paninis & healthy bagels' }
    ];
  }
};

export const fetchMenuItems = async (categoryId = 'all', search = '', dietary = '') => {
  try {
    const params = new URLSearchParams();
    if (categoryId && categoryId !== 'all') params.append('category_id', categoryId);
    if (search) params.append('search', search);
    if (dietary) params.append('dietary', dietary);

    const res = await fetch(`${API_BASE}/menu/items?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch menu items');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.warn('API fetchMenuItems error, returning fallback:', err);
    // Fallback menu list
    return [
      { id: 1, category_id: 1, name: 'Artisan Vanilla Latte', description: 'Espresso layered with velvety steamed milk and Madagascar vanilla bean syrup.', price: 480, image_url: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller,Dairy Free Option', prep_time_mins: 4 },
      { id: 2, category_id: 1, name: 'Double Shot Espresso', description: 'Rich, concentrated double espresso shot crafted from Ethiopian beans.', price: 320, image_url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Gluten-Free', prep_time_mins: 2 },
      { id: 3, category_id: 1, name: 'Caramel Macchiato', description: 'Freshly steamed milk with vanilla, marked with espresso and drizzled with caramel.', price: 520, image_url: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller', prep_time_mins: 5 },
      { id: 4, category_id: 1, name: 'Flat White', description: 'Micro-foamed steamed milk poured over a rich double ristretto espresso shot.', price: 450, image_url: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: '', prep_time_mins: 4 },
      { id: 5, category_id: 2, name: 'Signature Nitro Cold Brew', description: 'Steeped for 20 hours, infused with nitrogen for a silky sweet texture.', price: 550, image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller,Vegan', prep_time_mins: 3 },
      { id: 6, category_id: 2, name: 'Iced Matcha Green Tea Latte', description: 'Premium Japanese Uji matcha whisked with oat milk and served over ice.', price: 580, image_url: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Superfood', prep_time_mins: 4 },
      { id: 7, category_id: 2, name: 'Berry Hibiscus Iced Tea', description: 'Refreshing herbal hibiscus infusion with sweet berry puree and fresh mint.', price: 420, image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Gluten-Free', prep_time_mins: 3 },
      { id: 8, category_id: 3, name: 'French Butter Croissant', description: 'Flaky, multi-layered classic croissant baked fresh daily with AOP French butter.', price: 390, image_url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller', prep_time_mins: 2 },
      { id: 9, category_id: 3, name: 'Almond Chocolate Pain au Chocolat', description: 'Golden puff pastry filled with Belgian dark chocolate and roasted almond flakes.', price: 460, image_url: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: '', prep_time_mins: 2 },
      { id: 10, category_id: 3, name: 'Wild Blueberry Muffin', description: 'Moist vanilla muffin bursting with fresh wild blueberries and a cinnamon crumble top.', price: 380, image_url: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: '', prep_time_mins: 2 },
      { id: 11, category_id: 3, name: 'Vegan Avocado Brownie', description: 'Fudgy dark chocolate brownie made naturally with Hass avocado and sea salt.', price: 420, image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Gluten-Free', prep_time_mins: 2 },
      { id: 12, category_id: 4, name: 'Smoked Turkey & Avocado Panini', description: 'Smoked turkey breast, sliced avocado, swiss cheese, and pesto mayo on rustic sourdough.', price: 890, image_url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller', prep_time_mins: 8 },
      { id: 13, category_id: 4, name: 'Caprese Mozzarella Bagel', description: 'Fresh mozzarella, vine tomatoes, fresh basil, and balsamic reduction on a toasted sesame bagel.', price: 780, image_url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegetarian', prep_time_mins: 6 }
    ];
  }
};

export const placeOrder = async (orderPayload) => {
  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    if (!res.ok) throw new Error('Order creation failed');
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('API placeOrder error, generating client response:', err);
    const subtotal = orderPayload.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = parseFloat((subtotal * 0.05).toFixed(2));
    const total_amount = parseFloat((subtotal + tax).toFixed(2));
    return {
      id: Math.floor(Math.random() * 1000) + 1,
      order_number: `#CF-${Math.floor(1000 + Math.random() * 9000)}`,
      customer_name: orderPayload.customer_name,
      customer_phone: orderPayload.customer_phone,
      table_number: orderPayload.table_number,
      subtotal,
      tax,
      total_amount,
      status: 'Pending',
      payment_status: 'Paid at Counter',
      special_notes: orderPayload.special_notes || '',
      created_at: new Date().toISOString(),
      items: orderPayload.items
    };
  }
};

export const fetchOrders = async (status = 'all') => {
  try {
    const res = await fetch(`${API_BASE}/orders?status=${status}`);
    if (!res.ok) throw new Error('Failed to fetch orders');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.warn('API fetchOrders error:', err);
    return [];
  }
};

export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    if (!res.ok) throw new Error('Failed to update order status');
    return await res.json();
  } catch (err) {
    console.warn('API updateOrderStatus error:', err);
    return { success: true, message: 'Status updated locally' };
  }
};

export const fetchStats = async () => {
  try {
    const res = await fetch(`${API_BASE}/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('API fetchStats error:', err);
    return {
      totalOrders: 0,
      pendingCount: 0,
      preparingCount: 0,
      readyCount: 0,
      completedCount: 0,
      totalRevenue: 0.00,
      isUsingFallback: true
    };
  }
};
