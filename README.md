# 🏦 Smart Banking System

A modern, AI-powered banking application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring intelligent transaction categorization, fraud detection, and comprehensive financial management tools.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Usage](#-usage)
- [Screenshots](#-screenshots)

---

## ✨ Features

### 🤖 AI-Powered Features
- **Smart Transaction Categorization**: Automatically categorizes transactions using Google Gemini AI
- **AI Expense Analyzer**: Visual breakdown of spending patterns by category
- **Intelligent Fraud Detection**: Real-time monitoring for suspicious transactions

### 💰 Core Banking Features
- **User Authentication**: Secure JWT-based authentication with role-based access control
- **Account Management**: Support for Savings and Checking accounts
- **Fund Transfers**: Instant money transfers between accounts
- **Transaction History**: Complete transaction tracking with status monitoring
- **Financial Score**: Credit score tracking for users

### 🎯 Financial Planning
- **Savings Goals**: Create and track financial goals with deadlines
- **Goal Funding**: Allocate funds towards specific savings targets
- **Progress Tracking**: Visual progress indicators for goal completion

### 💳 Loan Management
- **Loan Applications**: Submit loan requests with purpose and amount
- **Loan Tracking**: Monitor loan application status (pending/approved/rejected)
- **Automated Disbursement**: Approved loans automatically credited to accounts

### 🛡️ Admin Portal
- **User Management**: View and manage all registered users
- **Loan Approval System**: Review and approve/reject loan applications
- **Fraud Monitoring**: Real-time fraud alert dashboard
- **System Analytics**: Overview of platform statistics

### 🔒 Security Features
- **Password Hashing**: Bcrypt encryption for secure password storage
- **JWT Authentication**: Token-based secure API access
- **Fraud Logging**: Comprehensive logging of suspicious activities
- **Transaction Flagging**: Automatic flagging of high-value transactions (>₹10,000)

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt.js** - Password hashing
- **Google Generative AI (Gemini)** - AI-powered transaction categorization
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Data visualization library
- **Lucide React** - Icon library

---

## 📁 Project Structure

```
smart-banking-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                    # MongoDB connection configuration
│   │   │
│   │   ├── models/
│   │   │   ├── User.js                  # User schema with authentication
│   │   │   ├── Account.js               # Bank account schema
│   │   │   ├── Transaction.js           # Transaction records
│   │   │   ├── Goal.js                  # Savings goals
│   │   │   ├── Loan.js                  # Loan applications
│   │   │   ├── Budget.js                # Budget tracking
│   │   │   ├── FraudLog.js              # Fraud detection logs
│   │   │   └── Notification.js          # User notifications
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js        # Authentication logic
│   │   │   ├── accountController.js     # Account management
│   │   │   ├── transactionController.js # Transaction & AI categorization
│   │   │   ├── goalController.js        # Goal management
│   │   │   ├── loanController.js        # Loan operations
│   │   │   └── adminController.js       # Admin operations
│   │   │
│   │   ├── middleware/
│   │   │   └── authMiddleware.js        # JWT verification & role checks
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.js                  # Authentication routes
│   │   │   ├── accounts.js              # Account routes
│   │   │   ├── transactions.js          # Transaction routes
│   │   │   ├── goals.js                 # Goal routes
│   │   │   ├── loans.js                 # Loan routes
│   │   │   └── admin.js                 # Admin routes
│   │   │
│   │   └── server.js                    # Express app entry point
│   │
│   ├── .env                             # Environment variables
│   ├── package.json                     # Backend dependencies
│   └── makeAdmin.js                     # Script to make user admin
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx                # Login/Register page
│   │   │   ├── Dashboard.jsx            # User dashboard
│   │   │   ├── Transfer.jsx             # Fund transfer page
│   │   │   ├── Goals.jsx                # Savings goals page
│   │   │   ├── Loans.jsx                # Loan management page
│   │   │   └── AdminDashboard.jsx       # Admin control panel
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx          # Global authentication state
│   │   │
│   │   ├── assets/                      # Images and static files
│   │   ├── App.jsx                      # Main app component
│   │   ├── api.js                       # Axios configuration
│   │   ├── main.jsx                     # React entry point
│   │   ├── App.css                      # Global styles
│   │   └── index.css                    # Tailwind imports
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── index.html                       # HTML template
│   ├── vite.config.js                   # Vite configuration
│   ├── package.json                     # Frontend dependencies
│   └── eslint.config.js                 # ESLint configuration
│
└── README.md                            # Project documentation
```

---

## 🗄️ Database Schema

### Collections Overview

The application uses **MongoDB** with **8 main collections**:

### 1. **Users Collection**
Stores user account information and authentication credentials.

```javascript
{
  _id: ObjectId,
  name: String,                    // User's full name
  email: String,                   // Unique email address
  password_hash: String,           // Bcrypt hashed password
  role: String,                    // 'user' or 'admin'
  financial_score: Number,         // Credit score (default: 700)
  createdAt: Date                  // Account creation timestamp
}
```

**Indexes:**
- `email`: Unique index for fast lookup and preventing duplicates

**Security:**
- Passwords are hashed using bcrypt with salt rounds
- Password field excluded from queries by default (`select: false`)

---

### 2. **Accounts Collection**
Bank accounts linked to users (Savings/Checking).

```javascript
{
  _id: ObjectId,
  user: ObjectId,                  // Reference to Users collection
  account_number: String,          // Unique 10-digit account number
  balance: Number,                 // Current account balance
  type: String,                    // 'savings' or 'checking'
  createdAt: Date                  // Account creation date
}
```

**Indexes:**
- `account_number`: Unique index
- `user`: Index for fast user-account lookup

**Business Logic:**
- Account number auto-generated (10-digit random number)
- New users start with ₹75,000 initial balance
- Balance updated on successful transactions

---

### 3. **Transactions Collection**
Records all financial transactions (credits/debits).

```javascript
{
  _id: ObjectId,
  account: ObjectId,               // Reference to Accounts collection
  amount: Number,                  // Transaction amount
  type: String,                    // 'credit' or 'debit'
  category: String,                // AI-generated category (e.g., 'Groceries')
  status: String,                  // 'completed', 'flagged', 'failed'
  description: String,             // Transaction description
  timestamp: Date                  // Transaction timestamp
}
```

**Indexes:**
- `account`: Index for user transaction history
- `timestamp`: Index for chronological sorting

**AI Integration:**
- Category automatically assigned by Google Gemini AI
- Analyzes transaction description to determine spending category

**Fraud Detection:**
- Transactions >₹10,000 automatically flagged
- Flagged transactions don't update account balance until reviewed

---

### 4. **Goals Collection**
User-defined savings goals with progress tracking.

```javascript
{
  _id: ObjectId,
  user: ObjectId,                  // Reference to Users collection
  name: String,                    // Goal name (e.g., "Vacation Fund")
  target_amount: Number,           // Target savings amount
  saved_amount: Number,            // Current saved amount (default: 0)
  deadline: Date,                  // Goal deadline
  createdAt: Date                  // Goal creation date
}
```

**Indexes:**
- `user`: Index for user goals lookup

**Features:**
- Progress calculation: `(saved_amount / target_amount) * 100`
- Incremental funding support

---

### 5. **Loans Collection**
Loan applications and approval tracking.

```javascript
{
  _id: ObjectId,
  user: ObjectId,                  // Reference to Users collection
  amount: Number,                  // Requested loan amount
  purpose: String,                 // Loan purpose/reason
  status: String,                  // 'pending', 'approved', 'rejected'
  interest_rate: Number,           // Interest rate (default: 5.0%)
  createdAt: Date                  // Application date
}
```

**Indexes:**
- `user`: Index for user loans
- `status`: Index for admin filtering

**Workflow:**
1. User submits loan request
2. Admin reviews in admin portal
3. On approval: loan amount credited to user's account
4. On rejection: status updated, no funds transferred

---

### 6. **Budgets Collection**
Monthly budget limits by category.

```javascript
{
  _id: ObjectId,
  user: ObjectId,                  // Reference to Users collection
  category: String,                // Budget category
  limit_amount: Number,            // Monthly spending limit
  current_spent: Number,           // Amount spent this month (default: 0)
  month: String,                   // Format: 'YYYY-MM'
  createdAt: Date                  // Budget creation date
}
```

**Indexes:**
- `user` + `month`: Compound index for monthly budgets

**Use Case:**
- Track spending limits per category
- Alert users when approaching budget limits

---

### 7. **FraudLogs Collection**
Logs suspicious transactions for admin review.

```javascript
{
  _id: ObjectId,
  transaction: ObjectId,           // Reference to Transactions collection
  reason: String,                  // Fraud detection reason
  severity: String,                // 'low', 'medium', 'high', 'critical'
  resolved: Boolean,               // Resolution status (default: false)
  timestamp: Date                  // Detection timestamp
}
```

**Indexes:**
- `transaction`: Index for transaction lookup
- `resolved`: Index for filtering unresolved cases

**Fraud Rules:**
- Transactions >₹10,000 flagged as high severity
- Extensible for ML-based fraud detection

---

### 8. **Notifications Collection**
User notifications and alerts.

```javascript
{
  _id: ObjectId,
  user: ObjectId,                  // Reference to Users collection
  message: String,                 // Notification message
  is_read: Boolean,                // Read status (default: false)
  timestamp: Date                  // Notification timestamp
}
```

**Indexes:**
- `user`: Index for user notifications
- `is_read`: Index for filtering unread notifications

**Notification Types:**
- Transaction alerts
- Fraud warnings
- Loan status updates
- Goal milestones

---

### Database Relationships

```
Users (1) ──────< (N) Accounts
  │                      │
  │                      │
  │                      └──< (N) Transactions ──> (1) FraudLogs
  │
  ├──────< (N) Goals
  │
  ├──────< (N) Loans
  │
  ├──────< (N) Budgets
  │
  └──────< (N) Notifications
```

---

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-banking
JWT_SECRET=your_jwt_secret_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 🔐 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port number | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/smart-banking` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key_123` |
| `GEMINI_API_KEY` | Google Gemini API key | `AIzaSy...` |

### Getting API Keys

**Google Gemini API:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy and paste into `.env` file

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | Login user | No |
| GET | `/me` | Get current user | Yes |

### Account Routes (`/api/accounts`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/my` | Get user's account | Yes |

### Transaction Routes (`/api/transactions`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/transfer` | Transfer funds | Yes |
| GET | `/` | Get user transactions | Yes |

### Goal Routes (`/api/goals`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create new goal | Yes |
| GET | `/` | Get user goals | Yes |
| PUT | `/:id/add-funds` | Add funds to goal | Yes |

### Loan Routes (`/api/loans`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Request loan | Yes |
| GET | `/` | Get user loans | Yes |

### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/users` | Get all users | Admin |
| GET | `/loans` | Get pending loans | Admin |
| PUT | `/loans/:id` | Approve/reject loan | Admin |
| GET | `/fraud` | Get fraud logs | Admin |

---

## 💻 Usage

### Creating an Account

1. Navigate to the login page
2. Click "Register" tab
3. Fill in:
   - Name
   - Email
   - Password
   - Account Type (Savings/Checking)
4. Submit to create account with ₹75,000 starting balance

### Making a Transfer

1. Login to dashboard
2. Click "Quick Transfer" button
3. Enter:
   - Recipient account number
   - Amount
   - Description
4. AI automatically categorizes the transaction
5. Transactions >₹10,000 are flagged for review

### Creating Savings Goals

1. Navigate to Goals page
2. Click "Create New Goal"
3. Enter:
   - Goal name
   - Target amount
   - Deadline
4. Add funds incrementally to track progress

### Applying for Loans

1. Navigate to Loans page
2. Click "Apply for Loan"
3. Enter:
   - Loan amount
   - Purpose
4. Wait for admin approval
5. Approved loans credited automatically

### Admin Functions

1. Login with admin account
2. Access Admin Portal from dashboard
3. Features:
   - View all users
   - Approve/reject loan applications
   - Monitor fraud alerts
   - View system statistics

### Making a User Admin

Run the provided script:
```bash
cd backend
node makeAdmin.js <user_email>
```

---

## 🎨 Screenshots

### User Dashboard
- Account balance display
- AI expense analyzer chart
- Recent transactions list
- Quick access to features

### Transfer Page
- Intuitive transfer form
- Real-time balance check
- AI-powered categorization

### Goals Page
- Visual progress tracking
- Goal creation interface
- Fund allocation system

### Admin Dashboard
- User management
- Loan approval system
- Fraud monitoring
- System analytics

---

## 🔧 Key Features Explained

### AI Transaction Categorization

The system uses Google Gemini AI to automatically categorize transactions:

```javascript
// Example categories:
- Groceries
- Entertainment
- Utilities
- Rent
- Dining
- Salary
- Transfer
- Other
```

### Fraud Detection System

**Current Rules:**
- Transactions >₹10,000 automatically flagged
- Flagged transactions require admin review
- Balance not updated until approval

**Future Enhancements:**
- ML-based pattern detection
- Velocity checks
- Geographic anomaly detection
- Device fingerprinting

### Financial Score

Users have a credit score (default: 700) that can be used for:
- Loan eligibility
- Interest rate calculation
- Credit limit determination

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Developer Notes

### Database Connection
- Uses Mongoose for MongoDB ODM
- Connection pooling enabled by default
- Automatic reconnection on connection loss

### Security Best Practices
- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens expire after 30 days
- CORS enabled for frontend communication
- Input validation on all endpoints

### Performance Optimizations
- Database indexes on frequently queried fields
- Pagination ready (can be implemented)
- Efficient aggregation pipelines
- Minimal data transfer with field selection

---

## 🐛 Known Issues & Future Enhancements

### Planned Features
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] Transaction receipts (PDF)
- [ ] Budget alerts
- [ ] Recurring transactions
- [ ] Multi-currency support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Export transaction history
- [ ] Bill payment integration

### Bug Fixes
- [ ] Handle concurrent transaction conflicts
- [ ] Improve error messages
- [ ] Add transaction rollback mechanism

---

## 📞 Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

---

