const { Product, Transaction, sequelize } = require('../models');
const { Op } = require('sequelize');

// GET /reports
const getReports = async (req, res, next) => {
  try {
    // Total inventory value
    const products = await Product.findAll();
    const totalInventoryValue = products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
    
    // Low stock alerts (e.g. less than 10 threshold)
    const lowStockThreshold = 10;
    const lowStockAlerts = products.filter(p => p.quantity < lowStockThreshold);

    // Sales summaries (total sales value)
    const transactions = await Transaction.findAll();
    const totalSalesValue = transactions.reduce((acc, t) => acc + parseFloat(t.total_price), 0);

    res.json({
      total_inventory_value: totalInventoryValue,
      total_products_count: products.length,
      low_stock_alerts_count: lowStockAlerts.length,
      low_stock_alerts: lowStockAlerts,
      total_sales_value: totalSalesValue,
      total_transactions: transactions.length
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReports
};
