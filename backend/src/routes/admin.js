const express = require('express');
const router = express.Router();
const { getUsers, getPendingLoans, updateLoanStatus, getFraudLogs } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users', protect, admin, getUsers);
router.get('/loans', protect, admin, getPendingLoans);
router.put('/loans/:id', protect, admin, updateLoanStatus);
router.get('/fraud', protect, admin, getFraudLogs);

module.exports = router;
