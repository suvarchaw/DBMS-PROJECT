const express = require('express');
const router = express.Router();
const { transferFunds, getTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

router.post('/transfer', protect, transferFunds);
router.get('/', protect, getTransactions);

module.exports = router;
