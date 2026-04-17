const Transaction = require('../models/Transaction');
const Account = require('../models/Account');
const FraudLog = require('../models/FraudLog');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper function to categorize expense using Gemini
const categorizeTransaction = async (description) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Categorize this bank transaction based on the description: "${description}". 
    Return ONLY a single word category (e.g., Groceries, Entertainment, Utilities, Rent, Dining, Salary, Transfer, Other). Do not add any extra text or punctuation.`;
    
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Uncategorized";
  }
};

// @desc    Transfer funds
// @route   POST /api/transactions/transfer
// @access  Private
exports.transferFunds = async (req, res) => {
  try {
    const { to_account_number, amount, description } = req.body;
    const from_user_id = req.user.id;

    if (!to_account_number || !amount || !description) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }

    // Get sender's account
    const senderAccount = await Account.findOne({ user: from_user_id });
    if (!senderAccount) {
      return res.status(404).json({ message: 'Sender account not found. Please create an account first.' });
    }

    if (senderAccount.balance < amount) {
      return res.status(400).json({ message: 'Insufficient funds' });
    }

    // Get receiver's account
    const receiverAccount = await Account.findOne({ account_number: to_account_number });
    if (!receiverAccount) {
      return res.status(404).json({ message: 'Receiver account not found' });
    }

    // AI Categorization
    const category = await categorizeTransaction(description);

    // Fraud Detection Simulation (Basic rules)
    let status = 'completed';
    let fraudFlagged = false;
    let fraudReason = '';

    if (amount > 10000) {
      status = 'flagged';
      fraudFlagged = true;
      fraudReason = 'Unusually large transaction amount (>10,000)';
    }

    // Create transaction record for Sender (Debit)
    const debitTransaction = await Transaction.create({
      account: senderAccount._id,
      amount,
      type: 'debit',
      category,
      status,
      description: `Transfer to ${to_account_number} - ${description}`
    });

    // Create transaction record for Receiver (Credit)
    const creditTransaction = await Transaction.create({
      account: receiverAccount._id,
      amount,
      type: 'credit',
      category,
      status,
      description: `Transfer from ${senderAccount.account_number} - ${description}`
    });

    // If not flagged, process the balance change
    if (status === 'completed') {
      senderAccount.balance -= amount;
      receiverAccount.balance += amount;
      await senderAccount.save();
      await receiverAccount.save();
    } else if (fraudFlagged) {
      // Log fraud
      await FraudLog.create({
        transaction: debitTransaction._id,
        reason: fraudReason,
        severity: 'high'
      });
    }

    res.status(201).json({
      message: status === 'flagged' ? 'Transaction flagged for review' : 'Transfer successful',
      transaction: debitTransaction
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res) => {
  try {
    const account = await Account.findOne({ user: req.user.id });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const transactions = await Transaction.find({ account: account._id }).sort({ timestamp: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
