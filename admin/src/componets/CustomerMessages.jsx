import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { FiMail, FiInbox, FiSearch, FiTrash2, FiSend, FiClock, FiEdit3, FiX, FiAlertTriangle } from 'react-icons/fi';
import { toast } from 'react-toastify';

const CustomerMessages = () => {
  const [userMessages, setuserMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [replyText, setReplyText] = useState({});
  const [editingId, setEditingId] = useState(null);

  // --- NEW MODAL STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 800);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchUsersMessages = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/usercontact/user-message`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setuserMessages(res.data.data || res.data);
    } catch (error) {
      toast.error("Failed to load messages");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsersMessages(); }, [token]);

  // --- UPDATED DELETE LOGIC ---
  const openDeleteModal = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedId) return;
    try {
      await axios.delete(`http://localhost:5000/usercontact/delete/${selectedId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setuserMessages(userMessages.filter(m => m._id !== selectedId));
      toast.success("Message deleted");
    } catch (error) {
      toast.error("Delete failed");
      console.log(error);
    } finally {
      setIsModalOpen(false);
      setSelectedId(null);
    }
  };

  const handleResponseAction = async (id, isUpdate = false) => {
    if (!replyText[id]) return toast.warn("Please enter a response");
    const endpoint = isUpdate 
      ? `http://localhost:5000/usercontact/edit-response/${id}` 
      : `http://localhost:5000/usercontact/reply/${id}`;

    try {
      await axios.put(endpoint, { reply: replyText[id] }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(isUpdate ? "Response updated!" : "Response sent!");
      setEditingId(null);
      fetchUsersMessages(); 
    } catch (error) {
      toast.error("Action failed");
      console.log(error);
    }
  };

  const filteredMessages = useMemo(() => {
    return userMessages.filter((mess) => {
      const search = debouncedSearchTerm.toLowerCase();
      const dateStr = new Date(mess.createdAt).toLocaleDateString();
      return (
        mess.name.toLowerCase().includes(search) ||
        mess.email.toLowerCase().includes(search) ||
        dateStr.includes(search)
      );
    });
  }, [debouncedSearchTerm, userMessages]);

  const formatDisplayDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8">
      {/* --- CUSTOM DIALOGUE BOX (MODAL) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                <FiAlertTriangle size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Delete Message?</h3>
              <p className="text-slate-500 text-sm mb-8 font-medium leading-relaxed">
                This action is permanent and cannot be undone. Are you sure you want to proceed?
              </p>
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 px-4 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 py-3 px-4 bg-red-500 text-white rounded-xl font-bold text-sm hover:bg-red-600 shadow-lg shadow-red-200 transition-all cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg text-white"><FiInbox size={24} /></div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Inbox</h1>
              <p className="text-slate-500 text-sm font-medium">Manage customer support threads</p>
            </div>
          </div>
          <div className="relative w-full md:w-72">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, email, date..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all shadow-sm"
            />
          </div>
        </div>

        {loading ? (
            <div className="text-center py-20 text-slate-400 font-bold uppercase tracking-widest animate-pulse">Syncing Database...</div>
        ) : filteredMessages.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
             <p className="text-slate-400 font-medium">No results found for "{debouncedSearchTerm}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredMessages.map((mess) => (
              <div key={mess._id} className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Sender Info */}
                  <div className="col-span-3">
                    <p className="font-black text-slate-900 truncate">{mess.name}</p>
                    <p className="text-xs text-slate-500 truncate mb-3">{mess.email}</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-[10px] text-slate-600 font-bold">
                        <FiClock size={12}/> {formatDisplayDate(mess.createdAt)}
                    </div>
                  </div>

                  {/* Message Area */}
                  <div className="col-span-7 bg-slate-50/50 p-5 rounded-3xl border border-slate-50">
                    <p className="text-sm text-slate-600 mb-6 italic">"{mess.message}"</p>
                    <div className="pt-4 border-t border-slate-200">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Support Response</span>
                        {mess.reply && editingId !== mess._id ? (
                            <div className="mt-2 p-4 bg-white border border-slate-100 rounded-2xl flex justify-between items-start gap-4">
                                <p className="text-sm text-slate-700 font-medium">
                                  <span className="text-green-500 mr-2 font-bold">✓</span>{mess.reply}
                                </p>
                                <button 
                                  onClick={() => {
                                    setEditingId(mess._id);
                                    setReplyText({...replyText, [mess._id]: mess.reply});
                                  }}
                                  className="p-2 cursor-pointer text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                >
                                  <FiEdit3 size={16}/>
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-2 mt-2">
                                <input 
                                    type="text" 
                                    value={replyText[mess._id] || ""}
                                    placeholder={mess.reply ? "Edit your response..." : "Type your response..."} 
                                    className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                                    onChange={(e) => setReplyText({...replyText, [mess._id]: e.target.value})}
                                />
                                <button 
                                    onClick={() => handleResponseAction(mess._id, !!mess.reply)}
                                    className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all cursor-pointer shadow-lg shadow-indigo-100"
                                >
                                    <FiSend size={16}/>
                                </button>
                                {editingId === mess._id && (
                                  <button onClick={() => setEditingId(null)} className="p-3 bg-slate-200 text-slate-600 rounded-xl hover:bg-slate-300">
                                    <FiX size={16}/>
                                  </button>
                                )}
                            </div>
                        )}
                    </div>
                  </div>

                  {/* Delete Button - Triggers Custom Modal */}
                  <div className="col-span-2 flex justify-end items-start">
                    <button 
                      onClick={() => openDeleteModal(mess._id)}
                      className="p-3 text-red-400 cursor-pointer hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerMessages;