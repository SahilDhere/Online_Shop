import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assests';
import { 
  FiPieChart, FiGrid, FiPackage, FiPlusCircle, 
  FiUsers, FiChevronDown, FiX ,FiLayout, FiImage, FiStar
} from 'react-icons/fi';

const Sidebar = ({ isOpen, setIsOpen }) => {
    const isLogin = !!localStorage.getItem("token");
    const [showReports, setShowReports] = useState(false);
    const reportRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate("");

    useEffect(() => {
        const handleClick = (e) => {
            if (reportRef.current && !reportRef.current.contains(e.target)) setShowReports(false);
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location, setIsOpen]);

    const [showDisplay, setShowDisplay] = useState(false); // State for Slider/Banner

    const navItems = [
        { to: '/dashboard', icon: <FiGrid />, label: 'Overview' },
        { to: '/product-list', icon: <FiPackage />, label: 'Inventory' },
        { to: '/add-product', icon: <FiPlusCircle />, label: 'New Product' },
        { to: '/register-users', icon: <FiUsers />, label: 'Customers' },
    ];

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300" 
                    onClick={() => setIsOpen(false)} 
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed md:sticky 
                /* FIX 1: top-16 or top-20 on mobile to prevent shadow bleed under navbar */
                top-0 md:top-20 
                left-0 h-screen md:h-[calc(100vh-5rem)] bg-white flex flex-col z-40
                transition-all duration-500 ease-in-out border-r border-slate-100
                ${isOpen 
                    ? 'w-80 translate-x-0 shadow-2xl' 
                    /* FIX 2: Added md:shadow-none to ensure shadows don't bleed when closed */
                    : '-translate-x-full w-24 md:w-72 md:translate-x-0 md:shadow-none'}
            `}>
                
                {/* Mobile Header */}
                <div className="h-28 flex md:hidden items-center px-6 border-b border-slate-50 gap-4 overflow-hidden">
                    <div className="flex-shrink-0">
                        <img 
                            src={assets.logo} 
                            alt="Admin Logo" 
                            className="h-16 w-16 rounded-2xl object-cover shadow-lg shadow-blue-100 border-2 border-slate-50" 
                        />
                    </div>
                    <div className="block">
                        <h1 className="font-black text-slate-900 tracking-tighter text-base leading-tight">
                             <span className="text-blue-600">ADMIN</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Console v2.4</p>
                    </div>
                    <button 
                        onClick={() => setIsOpen(false)} 
                        className="ml-auto p-2.5 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-full transition-all"
                    >
                        <FiX size={22}/>
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto no-scrollbar">
                    {navItems.map((item) => (
                        <NavLink 
                            key={item.to}
                            to={!isLogin ? '/login' : item.to}
                            className={({isActive}) => `
                                flex items-center gap-4 py-4 px-5 rounded-2xl transition-all duration-300 group
                                ${isActive 
                                    /* FIX 3: Reduced shadow size on mobile to prevent "reflection" effect */
                                    ? 'bg-blue-600 text-white shadow-lg md:shadow-xl shadow-blue-200/50' 
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'}
                            `}
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform flex-shrink-0">
                                {item.icon}
                            </span>
                            <span className={`${isOpen ? 'block' : 'hidden md:block'} font-bold text-[14px] tracking-tight whitespace-nowrap`}>
                                {item.label}
                            </span>
                        </NavLink>
                    ))}

                    <div className="my-6 border-t border-slate-50 mx-2" />

                    <div className="relative" ref={reportRef}>
                        <button 
                            onClick={() => !isLogin ? navigate('/login') : setShowDisplay(!showDisplay)}
                            className={`w-full flex items-center gap-4 py-4 px-5 rounded-2xl transition-all
                                ${showDisplay ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                            <FiLayout className="text-xl flex-shrink-0 cursor-pointer" />
                            <span className={`${isOpen ? 'block' : 'hidden md:block'} font-bold text-[14px] cursor-pointer`}>Display Core</span>
                            <FiChevronDown className={`ml-auto cursor-pointer transition-transform ${showDisplay ? 'rotate-180' : ''} ${isOpen ? 'block' : 'hidden md:block'}`} />
                        </button>

                        {isLogin && showDisplay && (
                            <div className={`mt-2 ${isOpen ? 'ml-12' : 'md:ml-12'} space-y-1 animate-in fade-in slide-in-from-top-1`}>
                                <NavLink 
                                    to="/manage-sliders" 
                                    className="flex items-center gap-2 py-2 text-sm text-slate-400 hover:text-blue-600 font-bold transition-all cursor-pointer"
                                >
                                    <FiImage size={14} /> Image Slider
                                </NavLink>
                                <NavLink 
                                    to="/manage-banners" 
                                    className="flex items-center gap-2 py-2 text-sm text-slate-400 hover:text-blue-600 font-bold transition-all cursor-pointer"
                                >
                                    <FiStar size={14} /> Advertising Banner
                                </NavLink>
                            </div>
                        )}
                    </div>


                    {/* Analytics Dropdown */}
                    <div className="relative" ref={reportRef}>
                        <button 
                            onClick={() => {
                                // If not logged in, send to login instead of opening menu
                                if (!isLogin) {
                                    navigate('/login');
                                } else {
                                    setShowReports(!showReports);
                                }
                            }}
                            className={`w-full flex items-center gap-4 py-4 px-5 rounded-2xl transition-all
                                ${showReports ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                            <FiPieChart className="text-xl flex-shrink-0 cursor-pointer" />
                            <span className={`${isOpen ? 'block' : 'hidden md:block'} font-bold text-[14px] cursor-pointer`}>Analytics</span>
                            <FiChevronDown className={`ml-auto cursor-pointer transition-transform ${showReports ? 'rotate-180' : ''} ${isOpen ? 'block' : 'hidden md:block'}`} />
                        </button>

                        {/* Only show sub-links if logged in AND dropdown is toggled */}
                        {isLogin && showReports && (
                            <div className={`mt-2 ${isOpen ? 'ml-12' : 'md:ml-12'} space-y-1 animate-in fade-in slide-in-from-top-1`}>
                                <NavLink 
                                    to="/customer-messages" 
                                    className="block py-2 text-sm text-slate-400 hover:text-blue-600 font-bold transition-all cursor-pointer"
                                >
                                    Customer Support
                                </NavLink>
                                <NavLink 
                                    to="/revenue" 
                                    className="block py-2 text-sm text-slate-400 hover:text-blue-600 font-bold transition-all cursor-pointer"
                                >
                                    Revenue
                                </NavLink>   
                            </div>
                        )}
                    </div>
                </nav>
            </aside>
        </>
    );
}

export default Sidebar;

