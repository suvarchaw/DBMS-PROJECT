const express = require('express');
const router = express.Router();
const { requestLoan, getLoans } = require('../controllers/loanController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, requestLoan).get(protect, getLoans);

module.exports = router;
