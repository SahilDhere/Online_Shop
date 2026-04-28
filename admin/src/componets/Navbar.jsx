
import React, { useEffect, useState, useRef } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assests";
import { FiMenu, FiBell, FiSearch, FiUser, FiInfo, FiLogOut, FiChevronDown, FiLogIn } from "react-icons/fi";

const Navbar = ({ setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(!!localStorage.getItem("token"));
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const menuRef = useRef(null);

const getUserData = () => {
  try {
    const savedUser = localStorage.getItem("user");
    if (savedUser && savedUser !== "undefined") {
      const parsed = JSON.parse(savedUser);
      return parsed;
    }
  } catch (error) {
    console.error("Error parsing user data:", error);
  }
  return null;
};

  const user = getUserData();
  const IMG_URL = "http://localhost:5000/images/";

  useEffect(() => {
    setIsLogin(!!localStorage.getItem("token"));
  }, [location]);

  const logout = () => {
    localStorage.clear(); 
    setIsLogin(false);
    setShowProfileMenu(false);
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white border-b border-slate-100 fixed top-0 left-0 w-full z-[150] h-20 flex items-center shadow-sm">
      <div className="max-w-full w-full px-4 md:px-8 flex justify-between items-center">
        
        {/* Left: Logo & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer"
          >
            <FiMenu size={22} />
          </button>
          
          <Link to="/" className="flex items-center gap-3">
             <img src={assets.logo} alt="Logo" className="h-10 w-10 rounded-xl object-contain bg-white p-1 border border-slate-100 shadow-sm" />
             <div className="hidden sm:block">
                <h1 className="font-black text-slate-900 tracking-tighter text-sm leading-none uppercase">
                  Online <span className="text-blue-600">Shop</span>
                </h1>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Admin Console</p>
             </div>
          </Link>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-2 md:gap-6">
          <div className="hidden lg:flex items-center bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl w-64 focus-within:border-blue-400 focus-within:bg-white transition-all mr-4">
            <FiSearch className="text-slate-400" />
            <input type="text" placeholder="Search products..." className="bg-transparent border-none outline-none ml-3 text-sm w-full font-medium" />
          </div>

          {isLogin ? (
            <div className="relative" ref={menuRef}>
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 p-1 pr-3 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer border border-transparent hover:border-slate-100"
              >
                <img 
                   src={user?.image ? `${IMG_URL}${user.image}` : `https://ui-avatars.com/api/?name=${user?.name || 'Admin'}&background=2563eb&color=fff`} 
                   className="w-10 h-10 rounded-xl object-cover shadow-md shadow-blue-100 border-2 border-white"
                   alt="Profile"
                />
                
                <div className="hidden md:block text-left">
                  <p className="text-xs font-black text-slate-900 leading-none">{user?.name || "Admin User"}</p>
                  <p className="text-[9px] text-green-500 font-black uppercase mt-1 tracking-tighter flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    Online
                  </p>
                </div>
                <FiChevronDown className={`text-slate-400 transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-[200] overflow-hidden origin-top-right transition-all">
                  <div className="px-5 py-4 border-b border-slate-50 mb-1 bg-slate-50/50">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Signed in as</p>
                    {/* SAFE CHECK FOR EMAIL */}
                    <p className="text-xs font-bold text-slate-800 truncate">{user?.email || "No Email Found"}</p>
                  </div>
                  
                  <button 
                    onClick={() => {navigate('/profile'); setShowProfileMenu(false)}} 
                    className="w-full flex items-center gap-3 px-5 py-3 text-sm text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer"
                  >
                    <FiUser className="text-blue-500" /> My Profile
                  </button>
                  
                  <button 
                    onClick={() => {navigate('/about'); setShowProfileMenu(false)}} 
                    className="w-full flex items-center gap-3 px-5 py-3 text-sm text-slate-600 font-bold hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer"
                  >
                    <FiInfo className="text-blue-500" /> About Platform
                  </button>

                  <div className="my-1 border-t border-slate-50" />
                  
                  <button 
                    onClick={logout} 
                    className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-red-50 font-black uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <FiLogOut /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link 
              to="/login"
              className="flex items-center gap-2 bg-slate-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-lg active:scale-95 cursor-pointer"
            >
              <FiLogIn size={16} />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;