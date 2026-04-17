import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { LogOut, Send, Activity, CreditCard, Target, HandCoins, ShieldCheck, Wallet, Building2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'];

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [accRes, transRes] = await Promise.all([
          api.get('/accounts/my'),
          api.get('/transactions')
        ]);
        setAccount(accRes.data);
        setTransactions(transRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Group transactions by category for the AI Expense Chart
  const expenseData = transactions
    .filter(t => t.type === 'debit' && t.status === 'completed')
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: t.category, value: t.amount });
      }
      return acc;
    }, []);

  const accountTypeLabel = account?.type === 'checking' ? 'Current Account' : 'Savings Account';
  const AccountIcon = account?.type === 'checking' ? Building2 : Wallet;

  if (loading) return <div className="min-h-screen flex items-center justify-center dark:bg-slate-900 dark:text-white text-xl">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <header className="flex justify-between items-center bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold">Namaste, {user?.name} 🙏</h1>
            <p className="text-slate-500 dark:text-slate-400">Welcome to your Smart Banking Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5" /> Score: {user?.financial_score}
            </div>
            <button onClick={handleLogout} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition">
              <LogOut className="w-5 h-5 text-slate-500" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Balance Card */}
          <div className="md:col-span-1 bg-gradient-to-br from-primary to-emerald-700 p-6 rounded-2xl text-white shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-100 font-medium mb-1">
                <AccountIcon className="w-4 h-4" />
                {accountTypeLabel}
              </div>
              <p className="text-emerald-100 font-medium text-sm mb-1">Total Balance</p>
              <h2 className="text-4xl font-bold">₹{account?.balance?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
              <p className="text-sm mt-2 opacity-80">A/C: {account?.account_number}</p>
            </div>
            <div className="space-y-2 mt-6">
              <button
                onClick={() => navigate('/transfer')}
                className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl font-medium transition flex justify-center items-center gap-2"
              >
                <Send className="w-4 h-4" /> Quick Transfer
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => navigate('/goals')} className="bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-sm font-medium transition flex justify-center items-center gap-1">
                  <Target className="w-4 h-4" /> Goals
                </button>
                <button onClick={() => navigate('/loans')} className="bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-sm font-medium transition flex justify-center items-center gap-1">
                  <HandCoins className="w-4 h-4" /> Loans
                </button>
              </div>
              {user?.role === 'admin' && (
                <button onClick={() => navigate('/admin')} className="w-full bg-slate-900/40 hover:bg-slate-900/60 text-white py-2 rounded-lg text-sm font-medium transition flex justify-center items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> Admin Portal
                </button>
              )}
            </div>
          </div>

          {/* AI Expense Analyzer Chart */}
          <div className="md:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-semibold mb-4">🤖 AI Expense Analyzer</h3>
            {expenseData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {expenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                      contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-slate-400 gap-2">
                <span className="text-4xl">💳</span>
                <p>Make a transfer to see your AI expense breakdown</p>
              </div>
            )}
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              {expenseData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  {entry.name} — ₹{entry.value.toLocaleString('en-IN')}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
          <div className="space-y-2">
            {transactions.length > 0 ? transactions.slice(0, 10).map(t => (
              <div key={t._id} className="flex justify-between items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${t.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                    {t.type === 'credit' ? <CreditCard className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-medium">{t.description}</p>
                    <div className="flex gap-2 text-xs text-slate-500 mt-1">
                      <span>{new Date(t.timestamp).toLocaleDateString('en-IN')}</span>
                      <span className="bg-slate-100 dark:bg-slate-700 px-2 rounded-full">{t.category}</span>
                      {t.status === 'flagged' && <span className="bg-amber-100 text-amber-700 px-2 rounded-full">⚠️ Flagged</span>}
                    </div>
                  </div>
                </div>
                <div className={`font-bold text-base ${t.type === 'credit' ? 'text-emerald-500' : 'text-red-500'}`}>
                  {t.type === 'credit' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
              </div>
            )) : (
              <p className="text-slate-500 text-center py-8">No transactions yet. Make your first transfer!</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
