const Loan = require('../models/Loan');
const Account = require('../models/Account');

// @desc    Request a loan
// @route   POST /api/loans
// @access  Private
exports.requestLoan = async (req, res) => {
  try {
    const { amount, purpose } = req.body;

    if (!amount || !purpose) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    const loan = await Loan.create({
      user: req.user.id,
      amount,
      purpose,
      interest_rate: 5.0
    });

    res.status(201).json(loan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user loans
// @route   GET /api/loans
// @access  Private
exports.getLoans = async (req, res) => {
  try {
    const loans = await Loan.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(loans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
