import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiSave, FiX, FiShield } from 'react-icons/fi';
import { toast } from 'react-toastify';

// 1. Define the Interface for State
interface AdminFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
  role: string;
  image: File | null;
}

const EditAdminProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const IMG_URL = "http://localhost:5000/images/";
  
  // 2. Apply the Interface to useState
  const [formData, setFormData] = useState<AdminFormData>({
    name: '', email: '', phone: '', address: '', bio: '', role: '', image: null
  });
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        bio: user.bio || '',
        role: user.role || 'admin',
        image: null // Always include image key to satisfy TS
      });
      if (user.image) setImagePreview(`${IMG_URL}${user.image}`);
    }
  }, []);

  // 3. Proper Typing for Event Handlers
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      // Explicitly append to avoid "key as any" errors
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('address', formData.address);
      data.append('bio', formData.bio);
      data.append('role', formData.role);
      if (formData.image) data.append('image', formData.image);

      const token = localStorage.getItem("token");
      const res = await axios.put('http://localhost:5000/admin/update-profile', data, {
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Content-Type': 'multipart/form-data' 
        }
      });

      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.admin));
        toast.success("Profile Updated!");
        navigate('/profile');
      }
    } catch (err) {
      toast.error("Update Failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-10">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
          <h2 className="text-2xl font-black flex items-center gap-2"><FiShield className="text-blue-400"/> Edit Admin Identity</h2>
          <button onClick={() => navigate('/profile')} className="p-2 hover:bg-white/10 rounded-xl cursor-pointer"><FiX size={24}/></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
          {/* Avatar Section */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <img 
                src={imagePreview || `https://ui-avatars.com/api/?name=${formData.name}`} 
                className="w-32 h-32 rounded-[2.5rem] object-cover border-4 border-slate-50 shadow-xl" 
                alt="preview"
              />
              <label className="absolute bottom-0 right-0 p-3 bg-blue-600 text-white rounded-2xl cursor-pointer hover:bg-blue-700 shadow-lg transition-transform active:scale-90">
                <FiCamera size={18} />
                <input type="file" hidden onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setFormData({...formData, image: file});
                    setImagePreview(URL.createObjectURL(file));
                  }
                }} accept="image/*" />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Fields */}
            {[
              { label: 'Full Name', name: 'name' as const, icon: <FiUser/>, type: 'text' },
              { label: 'Email Address', name: 'email' as const, icon: <FiMail/>, type: 'email' },
              { label: 'Phone Number', name: 'phone' as const, icon: <FiPhone/>, type: 'text' },
              { label: 'Custom Role', name: 'role' as const, icon: <FiShield/>, type: 'text' },
            ].map((input) => (
              <div key={input.name} className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{input.label}</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{input.icon}</span>
                  <input 
                    type={input.type} 
                    name={input.name} 
                    value={formData[input.name]} 
                    onChange={handleChange} 
                    className="w-full bg-slate-50 border border-slate-100 p-4 pl-12 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-slate-700" 
                    placeholder={`Enter ${input.label}`}
                  />
                </div>
              </div>
            ))}

            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Physical Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><FiMapPin/></span>
                <input 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleChange} 
                  className="w-full bg-slate-50 border border-slate-100 p-4 pl-12 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-slate-700" 
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Professional Bio</label>
              <textarea 
                name="bio" 
                value={formData.bio} 
                onChange={handleChange} 
                rows={3} 
                className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-slate-700 resize-none"
              ></textarea>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:bg-slate-300 active:scale-[0.98]"
          >
            {loading ? "Processing..." : <><FiSave /> Update Profile</>}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default EditAdminProfile;