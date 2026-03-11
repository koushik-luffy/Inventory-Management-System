const { Product, Transaction, sequelize } = require('../models');

// POST /transactions
const createTransaction = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { product_id, quantity_sold } = req.body;
    
    if (!product_id || quantity_sold === undefined || quantity_sold <= 0) {
      await t.rollback();
      return res.status(400).json({ error: 'Invalid transaction parameters' });
    }

    const product = await Product.findByPk(product_id, { transaction: t });
    if (!product) {
      await t.rollback();
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.quantity < quantity_sold) {
      await t.rollback();
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    // Update product quantity
    product.quantity -= quantity_sold;
    await product.save({ transaction: t });

    // Calculate total price
    const total_price = product.price * quantity_sold;

    // Create transaction record
    const trn = await Transaction.create({
      product_id,
      quantity_sold,
      total_price
    }, { transaction: t });

    await t.commit();
    res.status(201).json(trn);
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

module.exports = {
  createTransaction
};
