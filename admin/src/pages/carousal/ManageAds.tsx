import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiPlus, FiTrash2, FiImage, FiX, 
  FiLoader, FiEdit3, 
  FiTrendingUp,
  FiAlertTriangle, FiMapPin, FiPhone
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import axios from 'axios';

interface Advertisement {
  _id: string;
  brandName: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  image: string;
  link: string;
  position: string;
  stats: { clicks: number; views: number; };
}

const ManageAds = () => {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentAdId, setCurrentAdId] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState("");

  const [formData, setFormData] = useState({
    brandName: "",
    tagline: "",
    description: "",
    address: "",
    phone: "",
    link: "",
    position: "Home_Top"
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const backendUrl = "http://localhost:5000";
  const token = localStorage.getItem('token');

  const fetchAds = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/admin/ads/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) setAds(res.data.ads);
    } catch (error) {
      toast.error("Failed to sync campaigns");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => { fetchAds(); }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const openEditMode = (ad: Advertisement) => {
    setIsEditing(true);
    setCurrentAdId(ad._id);
    setFormData({
      brandName: ad.brandName,
      tagline: ad.tagline,
      description: ad.description || "",
      address: ad.address || "",
      phone: ad.phone || "",
      link: ad.link,
      position: ad.position
    });
    setPreview(`${backendUrl}/images/${ad.image}`);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setFormData({ brandName: "", tagline: "", description: "", address: "", phone: "", link: "", position: "Home_Top" });
    setFile(null);
    setPreview(null);
    setIsEditing(false);
    setCurrentAdId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.brandName || !formData.link) return toast.warning("Required fields missing");

    const data = new FormData();
    data.append('brandName', formData.brandName);
    data.append('tagline', formData.tagline);
    data.append('description', formData.description);
    data.append('address', formData.address);
    data.append('phone', formData.phone);
    data.append('link', formData.link);
    data.append('position', formData.position);
    if (file) data.append('image', file);

    setLoading(true);
    try {
      const endpoint = isEditing 
        ? `${backendUrl}/api/admin/ads/edit/${currentAdId}` 
        : `${backendUrl}/api/admin/ads/add`;
      
      const res = await axios({
        method: isEditing ? 'put' : 'post',
        url: endpoint,
        data,
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        toast.success(isEditing ? "Campaign Updated" : "Add Launched Successfully");
        setShowForm(false);
        resetForm();
        fetchAds();
      }
    } catch (error) {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (id: string, brand: string) => {
    setSelectedId(id);
    setSelectedBrand(brand);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedId || !token) return;
    setIsDeleting(true);
    try {
      await axios.delete(`${backendUrl}/api/admin/ads/delete/${selectedId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAds(ads.filter(ad => ad._id !== selectedId));
      toast.info("Campaign Removed");
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setSelectedId(null);
    }
  };

  // Reusable Tailwind class for the bluish border inputs
  const inputStyle = "w-full bg-slate-50 border border-indigo-100 rounded-2xl p-4 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none";

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 lg:p-12 font-sans text-slate-900">
      
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-6"><FiAlertTriangle size={40} /></div>
                <h3 className="text-2xl font-black mb-2 text-slate-900">Terminate Ad?</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">Confirm deletion of <span className="text-red-500 font-bold">"{selectedBrand}"</span>.</p>
                <div className="flex gap-3 w-full">
                  <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-slate-100 rounded-2xl font-black uppercase text-[10px] text-slate-600 cursor-pointer">Cancel</button>
                  <button onClick={confirmDelete} disabled={isDeleting} className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-black uppercase text-[10px] cursor-pointer">{isDeleting ? <FiLoader className="animate-spin mx-auto" /> : "Delete"}</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 mb-12 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h1 className="text-white text-4xl md:text-5xl font-black tracking-tight">Ad Manager <span className="text-indigo-400">Pro</span></h1>
              <p className="text-slate-400 font-medium mt-2 tracking-wide">Manage your premium advertising campaigns</p>
            </div>
            <button onClick={() => { if(showForm) resetForm(); setShowForm(!showForm); }} className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:bg-indigo-400 cursor-pointer hover:text-white transition-all flex items-center gap-3">
              {showForm ? <FiX size={18}/> : <FiPlus size={18}/>} {showForm ? "Cancel" : "Add Promotion"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <AnimatePresence>
            {showForm && (
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="lg:col-span-4">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 sticky top-10">
                  <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-800 uppercase tracking-tighter">
                    <FiTrendingUp className="text-indigo-600"/> {isEditing ? "Update Strategy" : "New Campaign"}
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="relative block cursor-pointer border-2 border-dashed border-indigo-100 rounded-[2rem] overflow-hidden aspect-video bg-slate-50 hover:bg-indigo-50 transition-colors">
                      {preview ? <img src={preview} className="w-full h-full object-cover" alt="Preview" /> : <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300"><FiImage size={40} /></div>}
                      <input type="file" hidden onChange={handleFileChange} />
                    </label>

                    <input type="text" placeholder="Brand Name" value={formData.brandName} onChange={(e) => setFormData({...formData, brandName: e.target.value})} className={`${inputStyle} font-black`} />
                    <input type="text" placeholder="Tagline" value={formData.tagline} onChange={(e) => setFormData({...formData, tagline: e.target.value})} className={`${inputStyle} font-medium`} />
                    
                    <textarea placeholder="Add Description..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className={`${inputStyle} h-24 resize-none`} />
                    <input type="text" placeholder="Business Address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className={inputStyle} />
                    <input type="text" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className={inputStyle} />
                    <input type="text" placeholder="Website Link" value={formData.link} onChange={(e) => setFormData({...formData, link: e.target.value})} className={inputStyle} />

                    <button disabled={loading} className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase text-[11px] hover:bg-slate-900 transition-all shadow-xl cursor-pointer">
                      {loading ? <FiLoader className="animate-spin mx-auto cursor-pointer" /> : isEditing ? "Push Updates" : "Deploy Campaign"}
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={showForm ? "lg:col-span-8" : "lg:col-span-12"}>
            {fetching ? (
              <div className="py-24 text-center"><FiLoader size={50} className="animate-spin mx-auto opacity-20" /></div>
            ) : (
              <div className={`grid grid-cols-1 ${showForm ? 'md:grid-cols-1 xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-8`}>
                {ads.map((ad) => (
                  <motion.div layout key={ad._id} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col">
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <img src={`${backendUrl}/images/${ad.image}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={ad.brandName} />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[9px] font-black text-indigo-600 uppercase">{ad.position}</div>
                    </div>
                    <div className="p-8 flex flex-col flex-1">
                      <h4 className="text-2xl font-black text-slate-800 uppercase tracking-tighter truncate">{ad.brandName}</h4>
                      <p className="text-slate-400 text-xs font-bold italic truncate mb-6">"{ad.tagline}"</p>
                      
                      <div className="space-y-2 mb-8 border-t border-slate-50 pt-4">
                        {ad.address && <p className="text-[11px] text-slate-500 flex items-center gap-2 font-medium"><FiMapPin className="text-indigo-500"/> {ad.address}</p>}
                        {ad.phone && <p className="text-[11px] text-slate-500 flex items-center gap-2 font-medium"><FiPhone className="text-indigo-500"/> {ad.phone}</p>}
                      </div>

                      <div className="flex gap-3 mt-auto">
                        <button onClick={() => openEditMode(ad)} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all"><FiEdit3 /> Edit</button>
                        <button onClick={() => openDeleteModal(ad._id, ad.brandName)} className="w-14 h-14 flex items-center justify-center bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all cursor-pointer"><FiTrash2 size={20} /></button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageAds;