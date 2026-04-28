// import React, { useEffect, useState, useCallback } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { FiArrowLeft, FiMessageSquare, FiClock, FiCheckCircle } from 'react-icons/fi';
// import { toast } from 'react-toastify';

// // Interface definition for Type Safety
// interface Inquiry {
//   _id: string;
//   name: string;
//   email: string;
//   message: string;
//   reply?: string;
//   createdAt: string;
//   updatedAt: string;
// }

// const UserInquiries = () => {
//   const [messages, setMessages] = useState<Inquiry[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const navigate = useNavigate();
  
//   // We only get the token to prove who we are to the server
//   const token = localStorage.getItem("token");

//   const fetchMyMessages = useCallback(async () => {
//     if (!token) {
//       setLoading(false);
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/usercontact/user-message`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
      
//       // We take the data directly from the response. 
//       // The Backend should be the one filtering this by the token owner.
//       const incomingData: Inquiry[] = res.data.data || [];
      
//       // Only show items that actually have a reply from the admin
//       const repliedMessages = incomingData.filter(m => m.reply && m.reply.trim() !== "");
      
//       setMessages(repliedMessages);
//     } catch (error) {
//       console.error("API Error:", error);
//       toast.error("Failed to load responses");
//     } finally {
//       setLoading(false);
//     }
//   }, [token]);

//   useEffect(() => {
//     fetchMyMessages();
//   }, [fetchMyMessages]);

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] py-12 px-6">
//       <div className="max-w-3xl mx-auto">
//         <button 
//           onClick={() => navigate("/profile")} 
//           className="flex items-center gap-2 text-slate-400 hover:text-slate-900 mb-8 font-bold text-sm"
//         >
//           <FiArrowLeft /> Back to Profile
//         </button>

//         <header className="mb-10">
//           <h1 className="text-3xl font-black text-slate-900 mb-2">Support Responses</h1>
//           <p className="text-slate-500 font-medium">Official replies to your inquiries.</p>
//         </header>

//         {loading ? (
//           <div className="py-20 text-center text-slate-400 font-bold animate-pulse">
//             LOADING DATA...
//           </div>
//         ) : messages.length === 0 ? (
//           <div className="bg-white p-16 rounded-[3rem] text-center border border-slate-100 shadow-sm">
//             <FiMessageSquare size={48} className="mx-auto text-slate-100 mb-4" />
//             <h3 className="text-slate-900 font-black text-xl mb-1">No Replies Found</h3>
//             <p className="text-slate-400 text-sm">Once an admin responds to your inquiry, it will appear here.</p>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {messages.map((msg) => (
//               <div key={msg._id} className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
//                 <div className="flex justify-between items-center mb-6">
//                   <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
//                     <FiClock className="text-indigo-500" /> 
//                     {new Date(msg.createdAt).toLocaleDateString('en-GB')}
//                   </div>
//                   <span className="px-4 py-1.5 bg-green-50 text-green-600 text-[10px] font-black rounded-full border border-green-100 uppercase tracking-tighter">
//                     Replied
//                   </span>
//                 </div>

//                 <div className="mb-8">
//                   <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2">Your Inquiry</p>
//                   <p className="text-slate-600 font-semibold italic border-l-4 border-indigo-100 pl-4">
//                     "{msg.message}"
//                   </p>
//                 </div>

//                 <div className="bg-slate-900 rounded-[2rem] p-6 relative overflow-hidden">
//                   <div className="flex items-center gap-2 mb-3 text-indigo-400">
//                     <FiCheckCircle size={16} />
//                     <p className="text-[10px] font-black uppercase tracking-[0.2em]">Official Response</p>
//                   </div>
//                   <p className="text-white text-sm font-medium leading-relaxed relative z-10">
//                     {msg.reply}
//                   </p>
//                   <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full"></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserInquiries;

import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiMessageSquare, FiClock, FiCheckCircle, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';

// Define the Inquiry Interface
interface Inquiry {
  _id: string;
  name: string;
  email: string;
  message: string;
  reply?: string;
  createdAt: string;
  updatedAt: string;
}

const UserInquiries = () => {
  const [messages, setMessages] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  
  // Using only the token for security and data fetching
  const token = localStorage.getItem("token");

  const fetchMyMessages = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/usercontact/user-message`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const allData: Inquiry[] = res.data.data || [];
      
      // Filter: Show only if a reply exists
      const repliedOnly = allData.filter(m => m.reply && m.reply.trim() !== "");
      
      setMessages(repliedOnly);
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Failed to load your responses");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchMyMessages();
  }, [fetchMyMessages]);

  // Helper function to format dates nicely
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-12 px-6">
      <div className="max-w-3xl mx-auto">
        
        <button 
          onClick={() => navigate("/profile")} 
          className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 mb-8 font-bold text-sm transition-colors group"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Profile
        </button>

        <header className="mb-10 border-b border-slate-200 pb-6">
          <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Resolution Center</h1>
          <p className="text-slate-500 font-medium">View official feedback and solutions provided by the admin team.</p>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Syncing Records</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="bg-white p-16 rounded-[3rem] text-center border border-slate-100 shadow-xl shadow-slate-200/50">
            <FiMessageSquare size={48} className="mx-auto text-slate-100 mb-6" />
            <h3 className="text-slate-900 font-black text-xl mb-2">Inbox is empty</h3>
            <p className="text-slate-400 text-sm max-w-xs mx-auto">You don't have any replied inquiries at the moment.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {messages.map((msg) => (
              <div key={msg._id} className="relative">
                {/* Vertical Connector Line */}
                <div className="absolute left-6 top-10 bottom-0 w-0.5 bg-slate-100 hidden md:block"></div>

                <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-shadow relative z-10">
                  
                  {/* Inquiry Block */}
                  <div className="mb-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-500">
                          <FiSend size={14} />
                        </div>
                        <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Your Sent Inquiry</h4>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                        <FiClock size={12} /> {formatDate(msg.createdAt)}
                      </div>
                    </div>
                    <div className="pl-10">
                      <p className="text-slate-700 font-medium leading-relaxed text-lg">
                        "{msg.message}"
                      </p>
                    </div>
                  </div>

                  {/* Reply Block */}
                  <div className="bg-slate-900 rounded-[2rem] p-8 relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2 text-indigo-400">
                        <FiCheckCircle size={20} />
                        <p className="text-[10px] font-black uppercase tracking-[0.2em]">Official Admin Response</p>
                      </div>
                      <div className="text-[10px] font-bold text-slate-500 flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full">
                        <FiCalendar size={12} /> Resolved: {formatDate(msg.updatedAt)}
                      </div>
                    </div>
                    
                    <p className="text-slate-200 text-base font-semibold leading-relaxed relative z-10 pl-7 border-l border-indigo-500/30">
                      {msg.reply}
                    </p>

                    {/* Background decoration */}
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-colors"></div>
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

// Internal icon for the send status
const FiSend = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" 
    height={size || "1em"} width={size || "1em"} className={className}
  >
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

export default UserInquiries;