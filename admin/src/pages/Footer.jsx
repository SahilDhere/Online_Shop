import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { assets } from '../assets/assests';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Function to handle auto-scroll to top
  const handleNavLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-10 pb-6 mt-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand & About */}
        <div className="space-y-5">
          <Link to="/" onClick={handleNavLinkClick} className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-white p-2 shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-transform">
              <img src={assets.logo} alt="Logo" className="h-full w-full object-contain" />
            </div>
            <span className="text-lg font-black text-white tracking-tighter uppercase">
              Online <span className="text-blue-500">Shop</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed max-w-xs text-slate-500">
            Premium tech and electronics delivered to your doorstep. Experience quality and innovation with every purchase.
          </p>
          {/* Social Icons moved under brand for a tighter look */}
          <div className="flex gap-3 pt-2">
            {[
              { icon: <FaFacebookF />, color: 'hover:bg-blue-600' },
              { icon: <FaTwitter />, color: 'hover:bg-sky-500' },
              { icon: <FaInstagram />, color: 'hover:bg-pink-600' },
              { icon: <FaLinkedinIn />, color: 'hover:bg-blue-700' }
            ].map((social, idx) => (
              <a 
                key={idx} 
                href="#" 
                className={`h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 ${social.color}`}
              >
                <span className="text-sm">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="md:pl-10">
          <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-5">Navigation</h3>
          <ul className="flex flex-col gap-3 text-sm font-medium">
            <li>
              <Link to="/" onClick={handleNavLinkClick} className="hover:text-blue-500 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/" onClick={handleNavLinkClick} className="hover:text-blue-500 transition-colors">Contact Us</Link>
            </li>
            <li>
              <Link to="/about" onClick={handleNavLinkClick} className="hover:text-blue-500 transition-colors">About Company</Link>
            </li>
          </ul>
        </div>

        {/* Address & Contact Details */}
        <div>
          <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-5">Reach Us</h3>
          <ul className="space-y-4 text-xs font-medium">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-blue-500 mt-0.5 flex-shrink-0" size={14} />
              <span className="leading-relaxed">
                123 Tech Park, Electronics City,<br />
                Phase 1, Pune, MH 411001, India
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-blue-500 flex-shrink-0" size={13} />
              <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-blue-500 flex-shrink-0" size={13} />
              <a href="mailto:support@onlineshop.com" className="hover:text-white transition-colors">support@onlineshop.com</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-slate-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-600">
        <p>© {currentYear} ONLINE SHOP. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6">
          <Link to="/privacy" onClick={handleNavLinkClick} className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" onClick={handleNavLinkClick} className="hover:text-white transition-colors">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;