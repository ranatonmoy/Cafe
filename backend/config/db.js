const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Environment variables
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'sillicat_cafe_db';
const DB_PORT = process.env.DB_PORT || 3306;

let pool = null;
let isUsingFallback = false;

// Fallback JSON store filepath
const FALLBACK_FILE = path.join(__dirname, '..', 'database', 'data_store.json');

// Default initial data for fallback mode
const initialSeedData = {
  categories: [
    { id: 1, name: 'Espresso & Hot Coffee', slug: 'coffee', icon: 'Coffee', description: 'Artisanal single-origin brews & rich espresso beverages' },
    { id: 2, name: 'Cold Brews & Iced Teas', slug: 'cold-drinks', icon: 'GlassWater', description: 'Chilled iced coffees, cold brews & refreshing teas' },
    { id: 3, name: 'Fresh Bakery & Pastries', slug: 'bakery', icon: 'Croissant', description: 'Oven-fresh croissants, muffins, & artisanal pastries' },
    { id: 4, name: 'Gourmet Sandwiches', slug: 'sandwiches', icon: 'Utensils', description: 'Fresh toasted paninis & healthy breakfast bagels' }
  ],
  menu_items: [
    { id: 1, category_id: 1, name: 'Artisan Vanilla Latte', description: 'Espresso layered with velvety steamed milk and Madagascar vanilla bean syrup.', price: 480.00, image_url: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller,Dairy Free Option', prep_time_mins: 4 },
    { id: 2, category_id: 1, name: 'Double Shot Espresso', description: 'Rich, concentrated double espresso shot crafted from Ethiopian beans.', price: 320.00, image_url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Gluten-Free', prep_time_mins: 2 },
    { id: 3, category_id: 1, name: 'Caramel Macchiato', description: 'Freshly steamed milk with vanilla, marked with espresso and drizzled with buttery caramel.', price: 520.00, image_url: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller', prep_time_mins: 5 },
    { id: 4, category_id: 1, name: 'Flat White', description: 'Micro-foamed steamed milk poured over a rich double wristretto espresso shot.', price: 450.00, image_url: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: '', prep_time_mins: 4 },
    { id: 5, category_id: 2, name: 'Signature Nitro Cold Brew', description: 'Steeped for 20 hours, infused with nitrogen for a silky sweet texture and creamy head.', price: 550.00, image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller,Vegan', prep_time_mins: 3 },
    { id: 6, category_id: 2, name: 'Iced Matcha Green Tea Latte', description: 'Premium Japanese Uji matcha whisked with oat milk and served over ice.', price: 580.00, image_url: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Superfood', prep_time_mins: 4 },
    { id: 7, category_id: 2, name: 'Berry Hibiscus Iced Tea', description: 'Refreshing herbal hibiscus infusion with sweet berry puree and fresh mint.', price: 420.00, image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Gluten-Free', prep_time_mins: 3 },
    { id: 8, category_id: 3, name: 'French Butter Croissant', description: 'Flaky, multi-layered classic croissant baked fresh daily with AOP French butter.', price: 390.00, image_url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller', prep_time_mins: 2 },
    { id: 9, category_id: 3, name: 'Almond Chocolate Pain au Chocolat', description: 'Golden puff pastry filled with Belgian dark chocolate and roasted almond flakes.', price: 460.00, image_url: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: '', prep_time_mins: 2 },
    { id: 10, category_id: 3, name: 'Wild Blueberry Muffin', description: 'Moist vanilla muffin bursting with fresh wild blueberries and a cinnamon crumble top.', price: 380.00, image_url: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: '', prep_time_mins: 2 },
    { id: 11, category_id: 3, name: 'Vegan Avocado Brownie', description: 'Fudgy dark chocolate brownie made naturally with Hass avocado and sea salt.', price: 420.00, image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegan,Gluten-Free', prep_time_mins: 2 },
    { id: 12, category_id: 4, name: 'Smoked Turkey & Avocado Panini', description: 'Smoked turkey breast, sliced avocado, swiss cheese, and pesto mayo on rustic sourdough.', price: 890.00, image_url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Bestseller', prep_time_mins: 8 },
    { id: 13, category_id: 4, name: 'Caprese Mozzarella Bagel', description: 'Fresh mozzarella, vine tomatoes, fresh basil, and balsamic reduction on a toasted sesame bagel.', price: 780.00, image_url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', is_available: 1, dietary_tags: 'Vegetarian', prep_time_mins: 6 }
  ],
  customers: [],
  orders: [],
  order_items: [],
  nextCustomerId: 1,
  nextOrderId: 100,
  nextOrderItemId: 1
};

// Helper for JSON store
function getStore() {
  if (!fs.existsSync(FALLBACK_FILE)) {
    fs.mkdirSync(path.dirname(FALLBACK_FILE), { recursive: true });
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(initialSeedData, null, 2));
    return initialSeedData;
  }
  try {
    const raw = fs.readFileSync(FALLBACK_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return initialSeedData;
  }
}

function saveStore(data) {
  fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2));
}

// Initialize database connection
async function initDbConnection() {
  try {
    // Attempt MySQL connection
    const connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      port: DB_PORT
    });

    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
    await connection.end();

    // Create pool
    pool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      port: DB_PORT,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // Verify pool connection
    const testConn = await pool.getConnection();
    testConn.release();
    console.log(`[Database] Connected successfully to MySQL server at ${DB_HOST}:${DB_PORT}/${DB_NAME}`);
    isUsingFallback = false;

    // Run schema creation
    await createTablesAndSeedMySQL();
  } catch (err) {
    console.warn(`[Database] MySQL Connection Notice: ${err.message}`);
    console.log(`[Database] Initializing high-reliability JSON Data Store fallback.`);
    isUsingFallback = true;
    getStore(); // Ensure fallback file initialized
  }
}

async function createTablesAndSeedMySQL() {
  if (isUsingFallback || !pool) return;

  try {
    // 1. Categories
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) NOT NULL UNIQUE,
        icon VARCHAR(50) DEFAULT 'coffee',
        description VARCHAR(255)
      )
    `);

    // 2. Menu Items
    await pool.query(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category_id INT NOT NULL,
        name VARCHAR(150) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(500),
        is_available BOOLEAN DEFAULT TRUE,
        dietary_tags VARCHAR(255) DEFAULT '',
        prep_time_mins INT DEFAULT 5,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
      )
    `);

    // 3. Customers
    await pool.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 4. Orders
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_number VARCHAR(50) NOT NULL UNIQUE,
        customer_id INT NOT NULL,
        customer_name VARCHAR(150) NOT NULL,
        customer_phone VARCHAR(50) NOT NULL,
        table_number VARCHAR(50) NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        tax DECIMAL(10, 2) NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        status ENUM('Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled') DEFAULT 'Pending',
        payment_status VARCHAR(50) DEFAULT 'Paid at Counter',
        special_notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES customers(id)
      )
    `);

    // 5. Order Items
    await pool.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        menu_item_id INT NOT NULL,
        item_name VARCHAR(150) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        quantity INT NOT NULL DEFAULT 1,
        customization VARCHAR(255) DEFAULT '',
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
      )
    `);

    // Check if seeded
    const [rows] = await pool.query('SELECT COUNT(*) as count FROM categories');
    if (rows[0].count === 0) {
      console.log('[Database] Seeding initial MySQL records...');
      for (const cat of initialSeedData.categories) {
        await pool.query(
          'INSERT INTO categories (id, name, slug, icon, description) VALUES (?, ?, ?, ?, ?)',
          [cat.id, cat.name, cat.slug, cat.icon, cat.description]
        );
      }
      for (const item of initialSeedData.menu_items) {
        await pool.query(
          'INSERT INTO menu_items (id, category_id, name, description, price, image_url, is_available, dietary_tags, prep_time_mins) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [item.id, item.category_id, item.name, item.description, item.price, item.image_url, item.is_available, item.dietary_tags, item.prep_time_mins]
        );
      }
    }
  } catch (err) {
    console.error('[Database Error during table creation]:', err.message);
  }
}

// Unified query wrapper supporting both MySQL & Fallback JSON store
async function query(sql, params = []) {
  if (!isUsingFallback && pool) {
    const [rows] = await pool.query(sql, params);
    return rows;
  }

  // Pure JS Fallback Engine
  const store = getStore();
  const lower = sql.trim().toLowerCase();

  if (lower.startsWith('select * from categories') || lower.startsWith('select id, name')) {
    return store.categories;
  }

  if (lower.includes('from menu_items')) {
    let items = [...store.menu_items];
    return items;
  }

  if (lower.startsWith('insert into customers')) {
    const id = store.nextCustomerId++;
    const customer = {
      id,
      name: params[0],
      phone: params[1],
      created_at: new Date().toISOString()
    };
    store.customers.push(customer);
    saveStore(store);
    return { insertId: id };
  }

  if (lower.startsWith('insert into orders')) {
    const id = store.nextOrderId++;
    const newOrder = {
      id,
      order_number: params[0],
      customer_id: params[1],
      customer_name: params[2],
      customer_phone: params[3],
      table_number: params[4],
      subtotal: parseFloat(params[5]),
      tax: parseFloat(params[6]),
      total_amount: parseFloat(params[7]),
      status: params[8] || 'Pending',
      payment_status: params[9] || 'Paid at Counter',
      special_notes: params[10] || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    store.orders.push(newOrder);
    saveStore(store);
    return { insertId: id };
  }

  if (lower.startsWith('insert into order_items')) {
    const id = store.nextOrderItemId++;
    const item = {
      id,
      order_id: params[0],
      menu_item_id: params[1],
      item_name: params[2],
      price: parseFloat(params[3]),
      quantity: parseInt(params[4], 10),
      customization: params[5] || ''
    };
    store.order_items.push(item);
    saveStore(store);
    return { insertId: id };
  }

  if (lower.includes('from orders')) {
    let orders = [...store.orders];
    // Attach items to each order
    return orders.map(o => {
      const items = store.order_items.filter(oi => oi.order_id === o.id);
      return { ...o, items };
    });
  }

  if (lower.startsWith('update orders set status')) {
    const status = params[0];
    const orderId = parseInt(params[1], 10);
    const order = store.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      order.updated_at = new Date().toISOString();
      saveStore(store);
      return { affectedRows: 1 };
    }
    return { affectedRows: 0 };
  }

  return [];
}

module.exports = {
  initDbConnection,
  query,
  getIsFallback: () => isUsingFallback
};
