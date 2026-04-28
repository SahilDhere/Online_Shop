import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast, Bounce, ToastContainer } from 'react-toastify';
import { FiMail, FiLock, FiArrowRight, FiShield } from 'react-icons/fi';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();  
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const res = await axios.post(`http://localhost:5000/admin/login`, {
        email,
        password
      });

      if (res.data.success) {
        toast.success(`Welcome back, Admin!`, {
          position: 'top-right',
          autoClose: 2000,
          transition: Bounce,
        });

        // Store both token and user object for the Navbar/Profile
        localStorage.setItem("token", res.data.token);
       const userData = {
          email: res.data.email,
          name: res.data.name || "Admin", // Fallback if name isn't sent
          image: res.data.image || null
        };
        
        localStorage.setItem("user", JSON.stringify(userData));

        setTimeout(() => {
          navigate('/');
        }, 1500);
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Authentication failed';
      toast.error(errMsg, {
        position: 'top-right',
        autoClose: 3000,
        transition: Bounce,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] relative overflow-hidden">
      <ToastContainer />
      
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10 px-4"
      >
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/50 border border-slate-100 p-10 md:p-12">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 mb-6">
              <FiShield className="text-white text-3xl" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Admin Login</h2>
            <p className="text-slate-400 text-sm font-medium mt-2">Enter your credentials to access the console</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Official Email</label>
              <div className="relative group">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <input
                  required
                  type="email"
                  className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all"
                  placeholder="admin@onlineshop.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Password</label>
                {/* <button type="button" className="text-[10px] font-bold text-blue-600 hover:underline">Forgot?</button> */}
              </div>
              <div className="relative group">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <input
                  required
                  type="password"
                  className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-slate-200 hover:shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Secure Access <FiArrowRight />
                </>
              )}
            </button>
          </form>

          {/* Footer Info */}
          <p className="text-center text-slate-400 text-[10px] mt-10 font-medium leading-relaxed">
            Authorized Personnel Only. <br /> 
            All login attempts are logged and monitored.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;