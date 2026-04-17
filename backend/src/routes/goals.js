const express = require('express');
const router = express.Router();
const { createGoal, getGoals, addFunds } = require('../controllers/goalController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createGoal).get(protect, getGoals);
router.route('/:id/add-funds').put(protect, addFunds);

module.exports = router;
