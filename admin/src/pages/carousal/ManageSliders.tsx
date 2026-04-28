import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiTrash2, FiUpload, FiLink, FiLoader, FiAlertTriangle, FiX, FiEdit3 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import axios from 'axios';

interface Slider {
  _id: string;
  image: string;
  title: string;
  link: string;
}

const ManageSliders = () => {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [link, setLink] = useState('');
  const [sliders, setSliders] = useState<Slider[]>([]);

  // --- EDIT STATE ---
  const [editingId, setEditingId] = useState<string | null>(null);

  // --- DELETE MODAL STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState("");

  const backendUrl = "http://localhost:5000";
  const token = localStorage.getItem('token');

  // 1. Fetch Sliders
  const fetchSliders = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/admin/slider/showsliders`);
      if (response.data.success) {
        setSliders(response.data.sliders);
      }
    } catch (error) {
      toast.error("Failed to load sliders");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchSliders();
  }, []);

  // 2. Handle File Input
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // 3. Reset Form / Cancel Edit
  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setLink('');
    setFile(null);
    setPreview(null);
  };

  // 4. Prefill Form for Editing
  const handleEditClick = (item: Slider) => {
    setEditingId(item._id);
    setTitle(item.title);
    setLink(item.link);
    setPreview(`${backendUrl}/images/${item.image}`);
    setFile(null); // Keep null unless user chooses a NEW file
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 5. Save or Update (Dynamic Endpoint)
  const handleSave = async () => {
    if (!title) return toast.warning("Title is required.");
    if (!editingId && !file) return toast.warning("Please upload an image.");
    if (!token) return toast.error("Authentication Error: Please log in again.");

    const formData = new FormData();
    if (file) formData.append('image', file);
    formData.append('title', title);
    formData.append('link', link);

    setLoading(true);
    try {
      // Endpoint logic based on your route: app.use('/api/admin/slider', ...)
      const url = editingId 
        ? `${backendUrl}/api/admin/slider/editslider/${editingId}` 
        : `${backendUrl}/api/admin/slider/addslider`;
      
      const response = await axios({
        method: editingId ? 'put' : 'post',
        url: url,
        data: formData,
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        toast.success(editingId ? "Slider updated successfully!" : "Slider added successfully!");
        resetForm();
        fetchSliders(); 
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  // 6. Delete Logic
  const openDeleteModal = (id: string, slideTitle: string) => {
    setSelectedId(id);
    setSelectedTitle(slideTitle);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedId || !token) return;

    try {
      const response = await axios.delete(`${backendUrl}/api/admin/slider/deleteslider/${selectedId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success("Slider removed");
        setSliders(sliders.filter(s => s._id !== selectedId));
        if (editingId === selectedId) resetForm();
      }
    } catch (error: any) {
      toast.error("Delete failed");
    } finally {
      setIsModalOpen(false);
      setSelectedId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8">
      
      {/* --- CUSTOM DELETE MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl relative">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 cursor-pointer"><FiX size={20} /></button>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-4"><FiAlertTriangle size={32} /></div>
                <h3 className="text-xl font-black text-slate-900 mb-2">Delete Slider?</h3>
                <p className="text-slate-500 text-sm mb-8 font-medium">Are you sure you want to delete <span className="text-slate-900 font-bold">"{selectedTitle}"</span>?</p>
                <div className="flex gap-3 w-full">
                  <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 px-4 bg-slate-100 text-slate-600 rounded-xl font-bold cursor-pointer hover:bg-slate-200">Cancel</button>
                  <button onClick={confirmDelete} className="flex-1 py-3 px-4 bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-red-200 cursor-pointer">Confirm</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Slider Management</h1>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Hero Section Banners</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- UPLOAD / EDIT FORM --- */}
          <div className="lg:col-span-1">
            <div className={`bg-white p-6 rounded-[2rem] shadow-xl border transition-all sticky top-10 ${editingId ? 'border-indigo-500 ring-4 ring-indigo-50' : 'border-slate-100'}`}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-slate-800 flex items-center gap-2">
                  {editingId ? <><FiEdit3 className="text-indigo-600" /> Update Slide</> : <><FiPlus className="text-indigo-600" /> New Slide</>}
                </h3>
                {editingId && (
                  <button onClick={resetForm} className="text-[10px] font-black uppercase text-red-500 bg-red-50 px-2 py-1 rounded-md cursor-pointer">Cancel</button>
                )}
              </div>

              <div className="space-y-4">
                <label className="block w-full h-40 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 transition-all overflow-hidden relative">
                  {preview ? (
                    <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                      <FiUpload size={24} />
                      <span className="text-xs font-bold mt-2">Upload Banner Image</span>
                    </div>
                  )}
                  <input type="file" hidden onChange={handleFileChange} accept="image/*" />
                </label>

                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Slider Title" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-100 outline-none focus:border-indigo-500 font-bold text-slate-700" />
                <input type="text" value={link} onChange={(e) => setLink(e.target.value)} placeholder="Redirect URL (e.g. /shop)" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-100 outline-none focus:border-indigo-500 font-bold text-slate-700" />

                <button
                  disabled={loading}
                  onClick={handleSave}
                  className={`w-full p-4 rounded-xl font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all flex justify-center items-center gap-2 cursor-pointer ${editingId ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'}`}
                >
                  {loading ? <FiLoader className="animate-spin" /> : editingId ? "Update Slider" : "Save Slider"}
                </button>
              </div>
            </div>
          </div>

          {/* --- SLIDERS LIST --- */}
          <div className="lg:col-span-2 space-y-4">
            {fetching ? (
              <div className="text-center py-20 text-slate-400 font-bold animate-pulse uppercase tracking-widest">Fetching Data...</div>
            ) : sliders.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200 text-slate-400 font-bold uppercase tracking-widest">No Slides Found</div>
            ) : (
              sliders.map((item) => (
                <div key={item._id} className={`bg-white p-4 rounded-[1.5rem] border flex items-center gap-6 group transition-all ${editingId === item._id ? 'border-indigo-500 shadow-lg translate-x-2' : 'border-slate-100 shadow-sm'}`}>
                  <div className="w-32 h-20 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-50">
                    <img
                      src={`${backendUrl}/images/${item.image}`}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-black text-slate-900 uppercase tracking-tight truncate">{item.title}</h4>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mt-1">
                      <FiLink size={12} /> <span className="truncate">{item.link || "No Redirect Link"}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(item)}
                      className={`p-3 rounded-xl transition-all cursor-pointer ${editingId === item._id ? 'bg-indigo-600 text-white' : 'text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50'}`}
                    >
                      <FiEdit3 size={20} />
                    </button>
                    <button
                      onClick={() => openDeleteModal(item._id, item.title)}
                      className="p-3 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageSliders;