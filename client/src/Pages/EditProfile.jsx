import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiCamera, FiArrowLeft, FiCheckCircle, FiPhone, FiMapPin, FiInfo } from 'react-icons/fi';
import { toast, ToastContainer } from 'react-toastify';

const EditProfile = () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Basic Info
  const [name, setName] = useState(storedUser?.name || '');
  const [email, setEmail] = useState(storedUser?.email || '');
  const [phone, setPhone] = useState(storedUser?.phone || '');
  
  // New Fields: Address & Bio
  const [address, setAddress] = useState(storedUser?.address || '');
  const [bio, setBio] = useState(storedUser?.bio || '');
  
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(
    storedUser?.image ? `http://localhost:5000/images/${storedUser.image}` : null
  );

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('address', address);
    formData.append('bio', bio);
    if (image) formData.append('image', image);

    try {
      const res = await axios.put(
        `http://localhost:5000/userAuth/edit/${storedUser?._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      localStorage.setItem("user", JSON.stringify(res.data.data));
      toast.success("Profile updated successfully!");
      setTimeout(() => navigate("/profile"), 1000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 flex flex-col items-center">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
      
      {/* Top Navigation */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm transition-colors"
        >
          <FiArrowLeft /> Back
        </button>
        <h1 className="text-sm font-black uppercase tracking-widest text-slate-400">Settings</h1>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <form onSubmit={handleSubmit}>
          
          {/* Header & Avatar */}
          <div className="relative h-32 bg-slate-900 flex justify-center">
            <div className="absolute -bottom-12">
              <div className="relative group">
                <img
                  src={preview || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                  alt="Avatar"
                  className="w-32 h-32 rounded-[2.5rem] object-cover border-[6px] border-white shadow-xl bg-slate-100"
                />
                <label className="absolute bottom-1 right-1 bg-blue-600 p-2.5 rounded-2xl text-white cursor-pointer hover:bg-blue-700 hover:scale-110 transition shadow-lg border-2 border-white">
                  <FiCamera size={18} />
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              </div>
            </div>
          </div>

          <div className="pt-20 px-8 pb-10">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Public Profile</h2>
              <p className="text-slate-400 text-sm">Manage your account details and preferences</p>
            </div>

            <div className="space-y-6">
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">Full Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      placeholder="Name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      placeholder="Email"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Phone & Bio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">Phone Number</label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">About You (Bio)</label>
                  <div className="relative">
                    <FiInfo className="absolute left-4 top-4 text-slate-300" />
                    <textarea
                      rows="1"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all font-medium text-slate-700 resize-none"
                      placeholder="Brief bio..."
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Full Address */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">Shipping Address</label>
                <div className="relative">
                  <FiMapPin className="absolute left-4 top-4 text-slate-300" />
                  <textarea
                    rows="2"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all font-medium text-slate-700"
                    placeholder="Street name, City, State, Zip..."
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-12">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-3xl font-black text-sm uppercase tracking-widest text-white shadow-xl transition transform active:scale-[0.98] flex items-center justify-center gap-2 ${
                  loading ? "bg-slate-200 cursor-not-allowed" : "bg-slate-900 hover:bg-blue-600 shadow-blue-100"
                }`}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <FiCheckCircle size={18} /> Update Profile
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;