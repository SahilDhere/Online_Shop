import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { assets } from '../assets/assests';
import {  
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaApplePay 
} from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  

  return (
    <footer className="bg-[#0f172a] text-gray-400 py-8 mt-12 border-t border-slate-800">
      
      {/* Compact Back to Top */}
      <button 
        onClick={scrollToTop}
        className="w-full bg-slate-800/30 py-2 mb-8 text-[10px] font-bold text-slate-500 hover:text-white transition-all uppercase tracking-[0.2em]"
      >
        Back to Top
      </button>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <img src={assets.logo} alt="Logo" className="h-8 brightness-0 invert opacity-80" />
          <p className="text-xs leading-relaxed max-w-xs">
            Premium tech and fashion. Quality assured, delivered fast.
          </p>
          <div className="flex space-x-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <a key={i} href="#" className="p-2 bg-slate-800/50 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-xs">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-sm mb-4">Links</h3>
          <ul className="grid grid-cols-1 gap-2 text-xs">
            <li><Link to="/" onClick={scrollToTop} className="hover:text-blue-400 transition-all">Home</Link></li>
            <li><Link to="/categories" onClick={scrollToTop} className="hover:text-blue-400 transition-all">Categories</Link></li>
            <li><Link to="/contact" onClick={scrollToTop} className="hover:text-blue-400 transition-all">Contact</Link></li>
            <li><Link to="/signup" onClick={scrollToTop}  className="hover:text-blue-400 transition-all">Sign Up</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-sm mb-4">Contact</h3>
          <div className="space-y-2 text-xs">
            <p>support@onlineshop.com</p>
            <p>+91 98765 43210</p>
            <p className="opacity-60">Pune, Maharashtra</p>
          </div>
        </div>

        {/* Newsletter - Tight Layout */}
        <div>
          <h3 className="text-white font-bold text-sm mb-4">Newsletter</h3>
          <div className="flex items-center bg-slate-800 rounded-xl p-1">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-transparent border-none px-3 py-1 text-xs text-white outline-none w-full"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-[10px] transition-all whitespace-nowrap">
              JOIN
            </button>
          </div>
        </div>
      </div>

      {/* Ultra-slim Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest">
          © {new Date().getFullYear()} <span className="text-slate-300">OnlineShop</span>
        </p>
          <div className="flex gap-4 text-2xl text-slate-700 items-center">
          <FaCcVisa className="hover:text-slate-400 cursor-pointer transition-colors" title="Visa Accepted" />
          <FaCcMastercard className="hover:text-slate-400 cursor-pointer transition-colors" title="Mastercard Accepted" />
          <FaCcPaypal className="hover:text-slate-400 cursor-pointer transition-colors" title="PayPal Accepted" />
          <FaApplePay className="text-3xl cursor-pointer hover:text-slate-400 transition-colors " title="Apple Pay Accepted" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;