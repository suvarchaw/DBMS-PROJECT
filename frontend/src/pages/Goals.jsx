import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { ArrowLeft, Target, Plus, TrendingUp } from 'lucide-react';

const Goals = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', target_amount: '', deadline: '' });
  const [addFundsData, setAddFundsData] = useState({});

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const res = await api.get('/goals');
      setGoals(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGoal = async (e) => {
    e.preventDefault();
    try {
      await api.post('/goals', { ...formData, target_amount: Number(formData.target_amount) });
      setFormData({ name: '', target_amount: '', deadline: '' });
      fetchGoals();
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddFunds = async (goalId) => {
    const amount = Number(addFundsData[goalId]);
    if (!amount || amount <= 0) return;
    try {
      await api.put(`/goals/${goalId}/add-funds`, { amount });
      setAddFundsData({ ...addFundsData, [goalId]: '' });
      fetchGoals();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">

        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h1 className="text-2xl font-bold flex items-center gap-2"><Target className="text-primary" /> Goal-Based Savings</h1>
          <p className="text-slate-500">Set financial goals and track your progress towards them.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Create Goal Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-fit">
            <h3 className="text-lg font-semibold mb-4">Create New Goal</h3>
            <form onSubmit={handleCreateGoal} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-400">Goal Name</label>
                <input required type="text" placeholder="e.g. Trip to Goa, iPhone 16" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg bg-transparent border-slate-300 dark:border-slate-600" />
              </div>
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-400">Target Amount (₹)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">₹</span>
                  <input required type="number" min="1" value={formData.target_amount} onChange={e => setFormData({ ...formData, target_amount: e.target.value })} className="w-full pl-8 pr-4 py-2 border rounded-lg bg-transparent border-slate-300 dark:border-slate-600" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-400">Target Date</label>
                <input required type="date" value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })} className="w-full px-4 py-2 border rounded-lg bg-transparent border-slate-300 dark:border-slate-600" />
              </div>
              <button type="submit" className="w-full bg-primary hover:bg-emerald-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Create Goal
              </button>
            </form>
          </div>

          {/* Goal List */}
          <div className="md:col-span-2 space-y-4">
            {loading ? <p>Loading goals...</p> : goals.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 p-10 rounded-2xl text-center text-slate-400">
                <Target className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No goals set yet. Start saving for something you love!</p>
              </div>
            ) : goals.map(goal => {
              const progress = Math.min((goal.saved_amount / goal.target_amount) * 100, 100);
              return (
                <div key={goal._id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold">{goal.name}</h3>
                      <p className="text-sm text-slate-500">Target: {new Date(goal.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">₹{goal.saved_amount.toLocaleString('en-IN')}</p>
                      <p className="text-sm text-slate-500">of ₹{goal.target_amount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 mb-1 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-emerald-400 h-4 rounded-full transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 mb-4">
                    <span>{progress.toFixed(1)}% achieved</span>
                    <span>₹{(goal.target_amount - goal.saved_amount).toLocaleString('en-IN')} remaining</span>
                  </div>

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">₹</span>
                      <input
                        type="number"
                        placeholder="Add amount"
                        value={addFundsData[goal._id] || ''}
                        onChange={(e) => setAddFundsData({ ...addFundsData, [goal._id]: e.target.value })}
                        className="w-full pl-7 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm bg-transparent"
                      />
                    </div>
                    <button onClick={() => handleAddFunds(goal._id)} className="bg-primary hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1 transition">
                      <TrendingUp className="w-4 h-4" /> Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Goals;
