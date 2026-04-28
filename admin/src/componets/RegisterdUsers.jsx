import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  FiSearch, FiMail, FiPhone, FiMapPin, 
  FiInfo, FiUser 
} from 'react-icons/fi';

const RegisteredUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  // New state to hold the "delayed" version of the search
  const [debouncedTerm, setDebouncedTerm] = useState("");

  const token = localStorage.getItem("token");

  // --- 1. Debounce Logic ---
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 800); // 800ms delay

    return () => clearTimeout(handler); // Cleanup timer if user types again before 800ms
  }, [searchTerm]);

  // --- 2. Data Fetching ---
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/userAuth/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success) {
          setUsers(res.data.users); 
        } else {
          setUsers([]); 
        }
      } catch (error) {
        console.error('Error fetching users:', error);
        setUsers([]); 
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  // --- 3. Filter using the DEBOUNCED term ---
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(debouncedTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(debouncedTerm.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8 bg-slate-50/50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">User Directory</h2>
            <p className="text-slate-500 font-medium mt-1">Total Registered: {users.length} Users</p>
          </div>

          <div className="relative w-full md:w-96 group">
            <FiSearch className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchTerm !== debouncedTerm ? 'text-blue-500 animate-pulse' : 'text-slate-400'}`} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={searchTerm}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all shadow-sm font-medium text-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {/* Optional: Visual indicator that debouncing is happening */}
            {searchTerm !== debouncedTerm && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-blue-400 uppercase tracking-widest">Typing...</span>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Accessing Database...</p>
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Basic Profile</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Contact Info</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Bio / About</th>
                    <th className="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-blue-50/20 transition-all group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <img
                            src={u.image ? `http://localhost:5000/images/${u.image}` : 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}
                            alt="User"
                            className="w-12 h-12 rounded-2xl object-cover shadow-sm group-hover:scale-110 transition-transform"
                          />
                          <div>
                            <p className="font-bold text-slate-900 leading-tight">{u.name}</p>
                            <p className="text-[10px] text-slate-400 font-black mt-1 uppercase tracking-tighter italic">#{u._id.slice(-6)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-slate-600 text-sm">
                            <FiMail className="text-blue-500 shrink-0" size={14} />
                            <span className="font-medium truncate max-w-[140px]">{u.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-600 text-sm">
                            <FiPhone className="text-green-500 shrink-0" size={14} />
                            <span className="font-medium">{u.phone || 'Not provided'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2 max-w-[220px]">
                          <FiInfo className="text-slate-300 mt-0.5 shrink-0" size={16} />
                          <p className="font-medium text-slate-500 leading-relaxed line-clamp-2">
                            {u.bio || "No biography added."}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2 max-w-[180px]">
                          <FiMapPin className="text-orange-400 mt-0.5 shrink-0" size={16} />
                          <p className="text-xs font-bold text-slate-600 leading-snug">
                            {u.address || 'No Address added.'}
                          </p>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredUsers.length === 0 && (
                <div className="py-20 text-center">
                  <FiUser size={40} className="mx-auto text-slate-200 mb-2" />
                  <p className="text-slate-400 font-bold">No users found matching your search</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisteredUsers;