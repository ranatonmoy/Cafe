const db = require('../config/db');

// GET /api/menu/categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await db.query('SELECT * FROM categories ORDER BY id ASC');
    res.json({ success: true, data: categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve categories.' });
  }
};

// GET /api/menu/items
exports.getMenuItems = async (req, res) => {
  try {
    const { category_id, search, dietary } = req.query;

    let items = await db.query('SELECT * FROM menu_items WHERE is_available = 1');

    // Filter in JS for full flexibility
    if (category_id && category_id !== 'all') {
      const catId = parseInt(category_id, 10);
      items = items.filter(item => item.category_id === catId);
    }

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(q) || 
        (item.description && item.description.toLowerCase().includes(q))
      );
    }

    if (dietary) {
      items = items.filter(item => 
        item.dietary_tags && item.dietary_tags.toLowerCase().includes(dietary.toLowerCase())
      );
    }

    res.json({ success: true, data: items, count: items.length });
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve menu items.' });
  }
};
