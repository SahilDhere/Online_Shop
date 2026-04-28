import React, { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { MdOutlineShoppingCart, MdMenu, MdClose, MdSearch } from 'react-icons/md';
import { assets } from '../assets/assests.js';
import { FaBoxOpen, FaUserCircle, FaSignOutAlt, FaHeart, FaChevronRight } from 'react-icons/fa';
import { FiHeadphones } from 'react-icons/fi'; 
import axios from 'axios';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0); 
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || "");
  
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [isLogin, setIsLogin] = useState(false);
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const IMG_URL = "http://localhost:5000/images/";

  // --- NEW: LOGIN GUARD FUNCTION ---
  // Use this whenever you want to protect a button or link
  const protectedNavigate = (targetPath) => {
    if (!token) {
      // If no token, redirect to signup/login
      navigate('/signup');
      setShowMenu(false);
    } else {
      // If logged in, proceed to target
      navigate(targetPath);
      setShowMenu(false);
    }
  };

  useEffect(() => {
    const query = searchParams.get('search') || "";
    setSearchQuery(query);
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`);
      setShowMenu(false);
      setDropdownOpen(false);
    } else {
      navigate('/');
    }
  };

  useEffect(() => {
    const fetchCartData = async () => {
      if (token && user?._id) {
        try {
          const res = await axios.get(`http://localhost:5000/api/cart/${user._id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.data && res.data.products) {
            const totalItems = res.data.products.reduce((acc, item) => acc + (item.quantity || 1), 0);
            setCartCount(totalItems);
          }
        } catch (error) {
          console.error("Error fetching cart count:", error);
        }
      }
    };
    setIsLogin(!!token);
    if (token) fetchCartData();
  }, [token, user?._id]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  const logout = () => {
    localStorage.clear();
    setIsLogin(false);
    setCartCount(0);
    navigate('/');
    setDropdownOpen(false);
    setShowMenu(false);
  };

  return (
    <nav className="bg-white fixed w-full top-0 z-[100] shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex-shrink-0">
            <Link to="/" onClick={() => setShowMenu(false)}>
              <img src={assets.logo} alt="Logo" className="h-10 w-auto object-contain" />
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 justify-center px-10">
            <form onSubmit={handleSearch} className="relative w-full max-w-xl group">
              <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-24 py-3 text-sm focus:ring-4 focus:ring-blue-50 focus:border-blue-400 outline-none transition-all"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-5 py-2 rounded-xl text-xs font-black uppercase tracking-tight hover:bg-blue-700 cursor-pointer shadow-lg shadow-blue-100 transition-all">
                Search
              </button>
            </form>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="hidden lg:flex items-center space-x-6 mr-4">
              <NavLink to="/" className={({isActive}) => isActive ? "text-blue-600 font-bold" : "text-slate-500 font-bold hover:text-blue-500"}>Home</NavLink>
              <NavLink to="/about" className={({isActive}) => isActive ? "text-blue-600 font-bold" : "text-slate-500 font-bold hover:text-blue-500"}>About</NavLink>
              
              {/* UPDATED: Shop link protected */}
              <button 
                onClick={() => protectedNavigate('/categories')} 
                className={`${location.pathname === '/categories' ? 'text-blue-600' : 'text-slate-500'} font-bold hover:text-blue-500 cursor-pointer`}
              >
                Shop
              </button>
            </div>

            {/* UPDATED: Cart button protected */}
            <button onClick={() => protectedNavigate('/cart')} className="p-2.5 text-slate-600 hover:bg-slate-50 rounded-full relative cursor-pointer transition-colors">
              <MdOutlineShoppingCart className="w-7 h-7" />
              {isLogin && cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {isLogin ? (
              <div className="hidden lg:block relative" ref={dropdownRef}>
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center focus:outline-none cursor-pointer">
                  <img 
                    src={user?.image ? `${IMG_URL}${user.image}` : `https://ui-avatars.com/api/?name=${user?.name}`} 
                    className={`h-10 w-10 rounded-full object-cover ring-2 transition-all duration-200 ${dropdownOpen ? 'ring-blue-500 shadow-lg scale-105' : 'ring-slate-100'}`} 
                    alt="Profile"
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-60 bg-white border border-slate-100 rounded-2xl shadow-2xl py-2 z-[250]">
                    <div className="px-5 py-3 border-b border-slate-50 mb-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Account</p>
                      <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                    </div>
                    <Link to="/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-5 py-3 text-slate-700 font-bold hover:bg-blue-50 transition-colors"><FaUserCircle className="text-blue-500 text-lg" /> Profile</Link>
                    <Link to="/favourites" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-5 py-3 text-slate-700 font-bold hover:bg-blue-50 transition-colors"><FaHeart className="text-pink-500 text-lg" /> Wishlist</Link>
                    <Link to="/orders" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-5 py-3 text-slate-700 font-bold hover:bg-blue-50 transition-colors"><FaBoxOpen className="text-orange-500 text-lg" /> Orders</Link>
                    <Link to="/contact" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-5 py-3 text-slate-700 font-bold hover:bg-blue-50 transition-colors"><FiHeadphones className="text-blue-600 text-lg" />Help & Support</Link>
                    
                    <div className="mt-2 pt-2 border-t border-slate-50">
                      <button onClick={logout} className="w-full flex items-center gap-3 px-5 py-3 text-red-500 font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-colors cursor-pointer"><FaSignOutAlt /> Sign Out</button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => navigate('/signup')} className="hidden lg:block bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer">
                Sign Up
              </button>
            )}

            <button onClick={() => setShowMenu(true)} className="lg:hidden p-2 text-slate-800 cursor-pointer hover:bg-slate-50 rounded-lg">
              <MdMenu size={32} />
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE PANEL --- */}
      <div className={`fixed inset-0 z-[200] transition-all duration-300 ${showMenu ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ${showMenu ? "opacity-100" : "opacity-0"}`} onClick={() => setShowMenu(false)}></div>
        <div className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${showMenu ? "translate-x-0" : "translate-x-full"}`}>
            <div className="p-6 flex items-center justify-between border-b border-slate-50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black italic shadow-lg shadow-blue-100">G</div>
                    <span className="font-black text-slate-900 text-lg tracking-tight uppercase">Menu</span>
                </div>
                <button onClick={() => setShowMenu(false)} className="p-2 bg-slate-100 rounded-full text-slate-500 hover:text-red-500 transition-colors cursor-pointer"><MdClose size={24}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <form onSubmit={handleSearch} className="relative">
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..." 
                        className="w-full bg-slate-50 rounded-2xl px-5 py-4 text-sm outline-none border border-slate-100 focus:border-blue-400 focus:bg-white transition-all"
                    />
                    <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-600 cursor-pointer"><MdSearch size={24}/></button>
                </form>
                <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Browse</p>
                    <NavLink to="/" onClick={() => setShowMenu(false)} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold hover:bg-blue-50">Home <FaChevronRight className="text-slate-300 text-xs" /></NavLink>
                    <NavLink to="/about" onClick={() => setShowMenu(false)} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold hover:bg-blue-50">About <FaChevronRight className="text-slate-300 text-xs" /></NavLink>
                    
                    {/* UPDATED: Mobile Shop button protected */}
                    <button onClick={() => protectedNavigate('/categories')} className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold hover:bg-blue-50 cursor-pointer">Shop <FaChevronRight className="text-slate-300 text-xs"/></button>
                </div>
            </div>
            {isLogin && (
                <div className="p-6 border-t border-slate-50">
                    <button onClick={logout} className="w-full flex items-center justify-center gap-3 p-4 text-red-500 font-black uppercase text-xs tracking-widest bg-red-50 rounded-2xl hover:bg-red-100 cursor-pointer"><FaSignOutAlt /> Sign Out</button>
                </div>
            )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;