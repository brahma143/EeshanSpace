//import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Retrieve user data stored during login
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      {/* Top Bar */}
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-12 bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm">Welcome back, {user?.name}</p>
        </div>
        <button 
          onClick={handleLogout}
          className="px-5 py-2.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-all font-medium text-sm"
        >
          Logout
        </button>
      </header>

      {/* Inside Content */}
      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg font-bold text-white mb-2">Total Rooms</h3>
            <p className="text-4xl font-extrabold text-indigo-400">50+</p>
          </div>
          <div className="bg-gradient-to-br from-purple-900/40 to-slate-900 border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg font-bold text-white mb-2">Active Residents</h3>
            <p className="text-4xl font-extrabold text-purple-400">100+</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-900/40 to-slate-900 border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg font-bold text-white mb-2">Pending Enquiries</h3>
            <p className="text-4xl font-extrabold text-cyan-400">12</p>
          </div>
        </div>
      </main>
    </div>
  );
}