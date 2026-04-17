import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { ArrowLeft, HandCoins, AlertCircle, Clock, CheckCircle, XCircle } from 'lucide-react';

const Loans = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ amount: '', purpose: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const res = await api.get('/loans');
      setLoans(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await api.post('/loans', { amount: Number(formData.amount), purpose: formData.purpose });
      setFormData({ amount: '', purpose: '' });
      setSuccess('Loan application submitted! Pending admin review.');
      fetchLoans();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to apply');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved': return <span className="flex items-center gap-1 text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full text-sm font-medium"><CheckCircle className="w-4 h-4" /> Approved</span>;
      case 'rejected': return <span className="flex items-center gap-1 text-red-600 bg-red-100 px-3 py-1 rounded-full text-sm font-medium"><XCircle className="w-4 h-4" /> Rejected</span>;
      default: return <span className="flex items-center gap-1 text-amber-600 bg-amber-100 px-3 py-1 rounded-full text-sm font-medium"><Clock className="w-4 h-4" /> Pending Review</span>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">

        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h1 className="text-2xl font-bold flex items-center gap-2"><HandCoins className="text-primary" /> Loan Center</h1>
          <p className="text-slate-500">Apply for a personal or business loan. Funds are credited instantly upon approval.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Loan Request Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-fit">
            <h3 className="text-lg font-semibold mb-4">Apply for a Loan</h3>
            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}
            {success && <div className="bg-emerald-50 text-emerald-600 p-3 rounded-lg text-sm mb-4">{success}</div>}

            <form onSubmit={handleApply} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-400">Loan Amount (₹)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">₹</span>
                  <input
                    required
                    type="number"
                    min="1000"
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full pl-8 pr-4 py-2 border rounded-lg bg-transparent border-slate-300 dark:border-slate-600"
                    placeholder="e.g. 50000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-400">Purpose</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Home Renovation, Education"
                  value={formData.purpose}
                  onChange={e => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg bg-transparent border-slate-300 dark:border-slate-600"
                />
              </div>

              <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 text-sm flex gap-2 text-slate-600 dark:text-slate-400">
                <AlertCircle className="w-5 h-5 text-primary shrink-0" />
                <p>Interest rate: <strong>5% per annum</strong>. Funds are credited instantly once approved.</p>
              </div>

              <button type="submit" className="w-full bg-primary hover:bg-emerald-600 text-white py-3 rounded-xl font-medium transition">
                Submit Application
              </button>
            </form>
          </div>

          {/* Applications History */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-lg font-semibold">Your Applications</h3>
            {loading ? <p>Loading...</p> : loans.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 p-10 rounded-2xl text-center text-slate-400">
                <HandCoins className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No loan applications yet.</p>
              </div>
            ) : loans.map(loan => (
              <div key={loan._id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-xl">₹{loan.amount.toLocaleString('en-IN')}</h4>
                  <p className="text-slate-500 text-sm">Purpose: {loan.purpose}</p>
                  <p className="text-xs text-slate-400 mt-1">Applied on {new Date(loan.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div>{getStatusBadge(loan.status)}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Loans;
