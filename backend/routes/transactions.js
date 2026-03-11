const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { checkApiKey } = require('../middleware/auth');

router.use(checkApiKey);
router.post('/', transactionController.createTransaction);

module.exports = router;
