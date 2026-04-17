import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { ShieldCheck, Users, HandCoins, AlertTriangle, Check, X } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [users, setUsers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [fraudLogs, setFraudLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    fetchAdminData();
  }, [user, navigate]);

  const fetchAdminData = async () => {
    try {
      const [uRes, lRes, fRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/loans'),
        api.get('/admin/fraud')
      ]);
      setUsers(uRes.data);
      setLoans(lRes.data);
      setFraudLogs(fRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoanAction = async (id, status) => {
    try {
      await api.put(`/admin/loans/${id}`, { status });
      fetchAdminData(); // Refresh list
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading Admin Portal...</div>;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <header className="flex justify-between items-center bg-slate-800 p-6 rounded-2xl border border-slate-700">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2"><ShieldCheck className="text-emerald-500" /> Admin Control Center</h1>
            <p className="text-slate-400">System Overview & Management</p>
          </div>
          <button onClick={() => navigate('/dashboard')} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm font-medium transition">
            Exit Admin
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Stats */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
              <div className="bg-blue-500/20 p-4 rounded-xl text-blue-400"><Users className="w-8 h-8" /></div>
              <div>
                <p className="text-slate-400 text-sm">Total Users</p>
                <h2 className="text-3xl font-bold">{users.length}</h2>
              </div>
            </div>
            
            {/* Fraud Logs */}
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 border-t-4 border-t-red-500 h-96 overflow-y-auto">
              <h3 className="font-bold mb-4 flex items-center gap-2"><AlertTriangle className="text-red-500 w-5 h-5" /> Fraud Alerts</h3>
              <div className="space-y-3">
                {fraudLogs.length === 0 ? <p className="text-slate-500">No fraud alerts.</p> : fraudLogs.map(log => (
                  <div key={log._id} className="bg-slate-900 p-3 rounded-lg border border-red-500/20">
                    <p className="text-sm font-semibold text-red-400">{log.reason}</p>
                    <p className="text-xs text-slate-400 mt-1">Severity: {log.severity}</p>
                    <p className="text-xs text-slate-500 mt-1">{new Date(log.timestamp).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pending Loans */}
          <div className="md:col-span-2 bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><HandCoins className="text-amber-400" /> Pending Loan Requests</h3>
            
            <div className="space-y-4">
              {loans.length === 0 ? <p className="text-slate-400">All caught up! No pending requests.</p> : loans.map(loan => (
                <div key={loan._id} className="bg-slate-900 p-5 rounded-xl border border-slate-700 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-xl">₹{loan.amount.toLocaleString('en-IN')}</h4>
                    <p className="text-slate-400 text-sm">User: {loan.user?.name} ({loan.user?.email})</p>
                    <p className="text-slate-400 text-sm">Purpose: {loan.purpose}</p>
                    <p className="text-xs text-slate-500 mt-2">Applied: {new Date(loan.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleLoanAction(loan._id, 'approved')} className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 p-2 rounded-lg flex items-center gap-1 transition">
                      <Check className="w-5 h-5" /> Approve
                    </button>
                    <button onClick={() => handleLoanAction(loan._id, 'rejected')} className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 p-2 rounded-lg flex items-center gap-1 transition">
                      <X className="w-5 h-5" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
