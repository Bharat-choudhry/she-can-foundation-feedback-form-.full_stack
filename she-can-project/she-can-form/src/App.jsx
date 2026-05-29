import React, { useState } from 'react';
import axios from 'axios';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

function App() {
  // 1. FORM STATES
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 2. ADMIN STATES
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(!!localStorage.getItem('adminToken'));
  const [view, setView] = useState('user'); // 'user' or 'admin'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Loading start
    try {
      const response = await axios.post('http://localhost:8000/api/form/submit', formData);
      if (response.data.success) {
        setIsSubmitted(true); // Success message 
        setFormData({ name: '', email: '', message: '' });  
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
      alert("Server running nahi hai shayad! Backend check karo.");
    } finally {
      setLoading(false); // Loading end
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAdminLoggedIn(false);
    setView('user');
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center p-4 relative overflow-x-hidden">
      
      {/* Background Blurs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* 🌐 Top Navigation Bar (Tailwind Styled) */}
      <nav className="relative z-10 w-full max-w-md bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 mb-8 flex justify-center gap-8 shadow-lg">
        <button 
          onClick={() => setView('user')} 
          className={`font-bold tracking-wide transition-colors ${view === 'user' ? 'text-pink-400 drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]' : 'text-slate-400 hover:text-white'}`}
        >
          🏠 User Form
        </button>
        <button 
          onClick={() => setView('admin')} 
          className={`font-bold tracking-wide transition-colors ${view === 'admin' ? 'text-pink-400 drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]' : 'text-slate-400 hover:text-white'}`}
        >
          🔒 Admin Panel
        </button>
      </nav>

      {/* ========================================= */}
      {/* VIEW 1: USER FORM (Tumhara khoobsurat UI) */}
      {/* ========================================= */}
      {view === 'user' && (
        <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] w-full max-w-md border border-white/10 relative z-10 transition-all duration-300">
          
          {isSubmitted ? (
            // --- SUCCESS SCREEN LAYOUT ---
            <div className="text-center py-10 animate-fade-in">
              <div className="w-20 h-20 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <span className="text-4xl text-white font-bold">✓</span>
              </div>
              <h3 className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent mb-2">Thank You!</h3>
              <p className="text-slate-200 font-semibold text-lg mb-2">Form submitted successfully</p>
              <p className="text-slate-400 text-sm px-4 mb-8">We have safely received your details and will get back to you shortly.</p>
              <button onClick={() => setIsSubmitted(false)} className="px-6 py-3 bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-slate-300 hover:text-white rounded-xl text-sm font-bold tracking-wide transition duration-200">
                ← Send Another Message
              </button>
            </div>
          ) : (
            // --- MAIN CONTACT FORM LAYOUT ---
            <>
              <div className="text-center mb-8">
                <span className="bg-gradient-to-r from-pink-500 to-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Empower Her</span>
                <h2 className="text-3xl font-black text-center bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mt-3 mb-2 tracking-tight">She Can Foundation</h2>
                <p className="text-slate-400 text-center text-sm">Make an impact. Let's build something amazing together.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative group">
                  <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block mb-2 transition-colors group-focus-within:text-pink-400">👤 Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your name" className="w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition duration-300" />
                </div>
                <div className="relative group">
                  <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block mb-2 transition-colors group-focus-within:text-pink-400">✉️ Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" className="w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition duration-300" />
                </div>
                <div className="relative group">
                  <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider block mb-2 transition-colors group-focus-within:text-pink-400">💬 Your Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="Drop your thoughts here..." rows="4" className="w-full px-5 py-3.5 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition duration-300 resize-none" />
                </div>
                <button type="submit" disabled={loading} className="w-full relative group overflow-hidden rounded-2xl p-[2px] focus:outline-none focus:ring-2 focus:ring-pink-500/50 mt-4">
                  <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 rounded-2xl transition-all duration-300 group-hover:opacity-90"></span>
                  <div className="relative px-6 py-3.5 bg-slate-950/40 rounded-[14px] text-white font-bold tracking-wide text-center transition-all duration-300 group-hover:bg-transparent flex items-center justify-center gap-2">
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">🚀</span>
                  </div>
                </button>
              </form>
            </>
          )}
        </div>
      )}

      {/* ========================================= */}
      {/* VIEW 2: ADMIN PANEL */}
      {/* ========================================= */}
      {view === 'admin' && (
        <div className="relative z-10 w-full max-w-4xl text-white">
          {!isAdminLoggedIn ? (
            <AdminLogin onLoginSuccess={() => setIsAdminLoggedIn(true)} />
          ) : (
            <AdminDashboard onLogout={handleLogout} />
          )}
        </div>
      )}

    </div>
  );
}

export default App;