const db = require('../config/db');

// Helper to generate custom order number #CF-1001
function generateOrderNumber() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `#CF-${random}`;
}

// POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const { customer_name, customer_phone, table_number, items, special_notes } = req.body;

    // Validation
    if (!customer_name || !customer_phone || !table_number) {
      return res.status(400).json({ 
        success: false, 
        message: 'Customer name, phone number, and table number are required.' 
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Order cart cannot be empty.' 
      });
    }

    // 1. Insert customer
    const custRes = await db.query(
      'INSERT INTO customers (name, phone) VALUES (?, ?)',
      [customer_name, customer_phone]
    );
    const customerId = custRes.insertId;

    // 2. Calculate Subtotal & Tax
    let subtotal = 0;
    const formattedItems = [];

    for (const item of items) {
      const price = parseFloat(item.price);
      const qty = parseInt(item.quantity, 10);
      const lineTotal = price * qty;
      subtotal += lineTotal;

      formattedItems.push({
        menu_item_id: item.id || item.menu_item_id,
        item_name: item.name || item.item_name,
        price,
        quantity: qty,
        customization: item.customization || ''
      });
    }

    const tax = parseFloat((subtotal * 0.05).toFixed(2)); // 5% Bangladesh restaurant VAT
    const total_amount = parseFloat((subtotal + tax).toFixed(2));
    const orderNumber = generateOrderNumber();

    // 3. Insert order
    const orderRes = await db.query(
      `INSERT INTO orders 
      (order_number, customer_id, customer_name, customer_phone, table_number, subtotal, tax, total_amount, status, payment_status, special_notes) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending', 'Paid at Counter', ?)`,
      [orderNumber, customerId, customer_name, customer_phone, table_number, subtotal, tax, total_amount, special_notes || '']
    );

    const orderId = orderRes.insertId;

    // 4. Insert order items
    for (const item of formattedItems) {
      await db.query(
        `INSERT INTO order_items (order_id, menu_item_id, item_name, price, quantity, customization) 
        VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.menu_item_id, item.item_name, item.price, item.quantity, item.customization]
      );
    }

    const createdOrder = {
      id: orderId,
      order_number: orderNumber,
      customer_id: customerId,
      customer_name,
      customer_phone,
      table_number,
      subtotal,
      tax,
      total_amount,
      status: 'Pending',
      payment_status: 'Paid at Counter',
      special_notes: special_notes || '',
      created_at: new Date().toISOString(),
      items: formattedItems
    };

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      data: createdOrder
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, message: 'Server error placing order.' });
  }
};

// GET /api/orders
exports.getOrders = async (req, res) => {
  try {
    const { status } = req.query;
    let orders = await db.query('SELECT * FROM orders');

    if (status && status !== 'all') {
      orders = orders.filter(o => o.status.toLowerCase() === status.toLowerCase());
    }

    // Sort newest first
    orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    res.json({ success: true, data: orders, count: orders.length });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve orders.' });
  }
};

// GET /api/orders/:id
exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const orders = await db.query('SELECT * FROM orders');
    const order = orders.find(o => String(o.id) === String(id) || o.order_number === id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    console.error('Error fetching order by ID:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch order details.' });
  }
};

// PATCH /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` 
      });
    }

    await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);

    res.json({ 
      success: true, 
      message: `Order status updated to ${status}.`,
      data: { id: parseInt(id, 10), status }
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ success: false, message: 'Failed to update order status.' });
  }
};
