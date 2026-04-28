import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiTarget, FiShield, FiTrendingUp } from 'react-icons/fi';
import { assets } from '../assets/assests';

const About = () => {
  // Ensure we start at the top when this component loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { label: 'Products', value: '10k+', icon: <FiTrendingUp className="text-blue-500" /> },
    { label: 'Happy Users', value: '50k+', icon: <FiCheckCircle className="text-green-500" /> },
    { label: 'Security', value: '100%', icon: <FiShield className="text-purple-500" /> },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-600 font-bold text-sm uppercase tracking-[0.3em] mb-4">Our Story</h2>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
              Redefining the <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                Digital Marketplace.
              </span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Welcome to <span className="font-bold text-slate-900">OnlineShop</span>. We aren't just a store; we are a high-performance ecosystem designed to bring the world's best tech directly to your hands with unparalleled efficiency.
            </p>
            
            <div className="flex gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
                Explore Shop
              </button>
              <button className="border border-slate-200 text-slate-600 px-8 py-4 rounded-2xl font-bold hover:bg-white transition-all">
                Contact Us
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-3xl blur-2xl opacity-50" />
            <img 
              src={assets.logo} 
              alt="About Us" 
              className="relative rounded-3xl w-full max-w-md mx-auto shadow-2xl border-8 border-white"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 text-2xl">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">{stat.value}</h3>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden rounded-[3rem] mx-4 lg:mx-10 mb-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-4 bg-blue-600/10 rounded-full mb-8"
          >
            <FiTarget className="text-blue-500 text-3xl" />
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black mb-8">Our Mission is Simple.</h2>
          <p className="text-slate-400 text-xl leading-relaxed mb-12">
            To provide a seamless, secure, and lightning-fast shopping experience that empowers consumers to access the latest technology without barriers. We believe in quality, transparency, and the power of innovation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h4 className="font-bold text-blue-400 mb-2">Efficiency First</h4>
              <p className="text-sm text-slate-400">Our logistics are optimized for the fastest possible delivery times.</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h4 className="font-bold text-green-400 mb-2">Customer Centric</h4>
              <p className="text-sm text-slate-400">24/7 support ensuring your journey with us is flawless.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;