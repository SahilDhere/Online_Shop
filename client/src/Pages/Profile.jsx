import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  FiEdit3, FiMail, FiUser, FiLogOut, FiShield, 
  FiPackage, FiHeart, FiMapPin, FiArrowLeft, FiChevronRight, FiPhone, FiInfo 
} from 'react-icons/fi';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser?._id;

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userId) return;
      try {
        const res = await axios.get(`http://localhost:5000/userAuth/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
        localStorage.setItem("user", JSON.stringify(res.data.user)); 
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, [token, userId]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFCFD] pb-24">
      {/* Top Header Navigation */}
      <div className="max-w-5xl mx-auto px-6 py-8 flex justify-between items-center">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors font-bold text-sm">
          <FiArrowLeft /> Back to Home
        </button>
        <button onClick={handleLogout} className="text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-50 px-4 py-2 rounded-xl transition-all">
          Sign Out
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Main Bio Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm text-center">
            <div className="relative inline-block mb-6">
              <img
                src={user.image ? `http://localhost:5000/images/${user.image}` : 'https://cdn-icons-png.flaticon.com/512/149/149071.png'}
                alt="Profile"
                className="w-32 h-32 rounded-[2.5rem] object-cover border-4 border-slate-50 shadow-inner"
              />
              <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-white"></div>
            </div>
            
            <h2 className="text-2xl font-black text-slate-900 mb-1">{user.name}</h2>
            <p className="text-slate-400 text-sm font-medium mb-6 px-4">
               {user.bio || "No bio added yet. Add a bio to tell people about yourself."}
            </p>
            
            <button 
              onClick={() => navigate("/edit-profile")}
              className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-slate-100"
            >
              Edit Profile
            </button>
          </div>

          {/* Quick Contact Info */}
          <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
             <div className="flex items-center gap-3 mb-4">
                <FiPhone className="text-slate-400" />
                <span className="text-sm font-bold text-slate-700">{user.phone || "No Phone Provided"}</span>
             </div>
             <div className="flex items-start gap-3">
                <FiMapPin className="text-slate-400 mt-1" />
                <span className="text-sm font-medium text-slate-500 leading-relaxed">
                   {user.address || "No primary address set."}
                </span>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Details & Menu */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Information Section */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8">Personal Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100 flex items-center gap-4">
                <div className="p-2.5 bg-white rounded-xl shadow-sm text-blue-600"><FiUser /></div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase">Username</p>
                  <p className="text-sm font-bold text-slate-800">{user.name}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100 flex items-center gap-4">
                <div className="p-2.5 bg-white rounded-xl shadow-sm text-indigo-600"><FiMail /></div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase">Email</p>
                  <p className="text-sm font-bold text-slate-800">{user.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Shortcuts with Navigation URLs */}
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-4">Account Menu</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button 
              onClick={() => navigate("/orders")}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50/50 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FiPackage size={20}/>
              </div>
              <p className="text-sm font-black text-slate-800">Orders</p>
              <p className="text-[11px] text-slate-400 font-medium">History & Tracking</p>
            </button>

            <button 
              onClick={() => navigate("/favourites")}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:border-red-200 hover:shadow-lg hover:shadow-red-50/50 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FiHeart size={20}/>
              </div>
              <p className="text-sm font-black text-slate-800">Wishlist</p>
              <p className="text-[11px] text-slate-400 font-medium">Saved Products</p>
            </button>

            <button 
              onClick={() => navigate("/edit-profile")}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:border-green-200 hover:shadow-lg hover:shadow-green-50/50 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-green-50 text-green-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FiMapPin size={20}/>
              </div>
              <p className="text-sm font-black text-slate-800">Addresses</p>
              <p className="text-[11px] text-slate-400 font-medium">Shipping Details</p>
            </button>

          <button 
            onClick={() => navigate("/my-inquiries")}
            className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50/50 transition-all text-left group"
          >
            <div className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FiMail size={20}/>
            </div>
            <p className="text-sm font-black text-slate-800">Support Inbox</p>
            <p className="text-[11px] text-slate-400 font-medium">Admin Responses</p>
          </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Profile;