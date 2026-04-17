const User = require('../models/User');
const Loan = require('../models/Loan');
const FraudLog = require('../models/FraudLog');
const Account = require('../models/Account');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password_hash');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all pending loans
// @route   GET /api/admin/loans
// @access  Private/Admin
exports.getPendingLoans = async (req, res) => {
  try {
    const loans = await Loan.find({ status: 'pending' }).populate('user', 'name email');
    res.json(loans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve or reject a loan
// @route   PUT /api/admin/loans/:id
// @access  Private/Admin
exports.updateLoanStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'approved' or 'rejected'
    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    loan.status = status;
    await loan.save();

    // If approved, deposit the money into the user's account
    if (status === 'approved') {
      const account = await Account.findOne({ user: loan.user });
      if (account) {
        account.balance += loan.amount;
        await account.save();
      }
    }

    res.json(loan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get fraud logs
// @route   GET /api/admin/fraud
// @access  Private/Admin
exports.getFraudLogs = async (req, res) => {
  try {
    const logs = await FraudLog.find({}).populate({
      path: 'transaction',
      populate: { path: 'account' }
    }).sort({ timestamp: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
