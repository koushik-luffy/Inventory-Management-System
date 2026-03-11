const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { checkApiKey } = require('../middleware/auth');

router.use(checkApiKey);
router.get('/', reportController.getReports);

module.exports = router;
