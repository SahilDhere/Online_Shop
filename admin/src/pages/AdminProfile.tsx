import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiShield, FiCalendar, FiEdit2, FiPhone, FiMapPin, FiHash } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

interface AdminData {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
  role: string;
  image?: string;
  createdAt: string;
}

const AdminProfile = () => {
  const [admin, setAdmin] = useState<AdminData | null>(null);
  const IMG_URL = "http://localhost:5000/images/";
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setAdmin(JSON.parse(savedUser));
  }, []);

  if (!admin) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
      <div className="text-slate-400 font-black uppercase tracking-widest animate-pulse">Loading Node...</div>
    </div>
  );

  return (
    // Reduced padding-top from pt-28 to pt-4/pt-8 for a tighter look
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 pt-6 md:pt-10 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="max-w-6xl mx-auto"
      >
        
        {/* Header Section - More Compact */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 px-2">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Profile</h1>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Console / Identity</p>
          </div>
          <button 
            onClick={() => navigate("/admin-edit-profile")} 
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-100 cursor-pointer active:scale-95"
          >
            <FiEdit2 size={18} /> Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          
          {/* Sidebar / Identity Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-slate-900"></div>
              
              <div className="relative mt-6">
                <img 
                  src={admin.image ? `${IMG_URL}${admin.image}` : `https://ui-avatars.com/api/?name=${admin.name}&background=2563eb&color=fff&size=128`} 
                  className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-xl mx-auto" 
                  alt="Admin"
                />
                <h2 className="text-xl font-black text-slate-900 mt-5 uppercase tracking-tight">{admin.name}</h2>
                <div className="inline-flex items-center gap-1.5 mt-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full">
                  <FiShield size={12} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{admin.role || 'Admin'}</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-50">
                <p className="text-slate-500 text-sm leading-relaxed italic">
                  "{admin.bio || 'System Administrator'}"
                </p>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-10">
                {[
                  { label: 'Email Address', val: admin.email, icon: <FiMail className="text-blue-500"/> },
                  { label: 'Phone Number', val: admin.phone, icon: <FiPhone className="text-blue-500"/> },
                  { label: 'System Role', val: admin.role, icon: <FiShield className="text-blue-500"/> },
                  { label: 'Joined Date', val: new Date(admin.createdAt).toLocaleDateString(), icon: <FiCalendar className="text-blue-500"/> },
                  { label: 'Location', val: admin.address, icon: <FiMapPin className="text-blue-500"/> },
                  { label: 'Account ID', val: admin._id, icon: <FiHash className="text-blue-500"/> },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1 group">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">
                      {item.label}
                    </label>
                    <div className="flex items-center gap-3 text-slate-700 font-bold border-b border-slate-50 pb-3 group-hover:border-blue-100 transition-colors">
                      <span className="p-2 bg-slate-50 rounded-lg text-slate-400 group-hover:text-blue-500 group-hover:bg-blue-50 transition-all">
                        {item.icon}
                      </span>
                      <span className="truncate text-base">{item.val || 'Not Set'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simple Security Banner */}
            <div className="bg-slate-900 rounded-[1.5rem] p-6 text-white flex items-center gap-4 shadow-lg shadow-slate-200">
               <div className="p-3 bg-white/10 rounded-xl">
                 <FiShield size={20} className="text-blue-400" />
               </div>
               <div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Security Status</p>
                 <p className="text-xs text-slate-300">Your administrative permissions are fully verified for this session.</p>
               </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default AdminProfile;