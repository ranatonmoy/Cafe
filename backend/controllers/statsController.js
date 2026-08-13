const db = require('../config/db');

// GET /api/stats
exports.getDashboardStats = async (req, res) => {
  try {
    const orders = await db.query('SELECT * FROM orders');

    const totalOrders = orders.length;
    const pendingCount = orders.filter(o => o.status === 'Pending').length;
    const preparingCount = orders.filter(o => o.status === 'Preparing').length;
    const readyCount = orders.filter(o => o.status === 'Ready').length;
    const completedCount = orders.filter(o => o.status === 'Completed').length;

    const totalRevenue = orders
      .filter(o => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0);

    res.json({
      success: true,
      data: {
        totalOrders,
        pendingCount,
        preparingCount,
        readyCount,
        completedCount,
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        isUsingFallback: db.getIsFallback()
      }
    });
  } catch (error) {
    console.error('Error getting dashboard stats:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve stats.' });
  }
};
