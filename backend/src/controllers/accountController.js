const Account = require('../models/Account');

// @desc    Get user account
// @route   GET /api/accounts/my
// @access  Private
exports.getMyAccount = async (req, res) => {
  try {
    const account = await Account.findOne({ user: req.user.id });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }
    res.json(account);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
