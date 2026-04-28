import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiX, FiExternalLink, FiMapPin, FiPhone } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const TailwindCarousel = () => {
  const [sliders, setSliders] = useState([]);
  const [allAds, setAllAds] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [adIndex, setAdIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const timeoutRef = useRef(null);
  const adTimeoutRef = useRef(null); // Ref for Modal Auto-play

  const backendUrl = "http://localhost:5000";

  const fetchData = async () => {
    try {
      const [sliderRes, adsRes] = await Promise.all([
        axios.get(`${backendUrl}/api/admin/slider/showsliders`),
        axios.get(`${backendUrl}/api/admin/ads/all`)
      ]);

      if (sliderRes.data.success) setSliders(sliderRes.data.sliders);
      
      if (adsRes.data.success && adsRes.data.ads.length > 0) {
        setAllAds(adsRes.data.ads);
        // Show modal after a short delay
        setTimeout(() => setShowModal(true), 1500); 
      }
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // --- Main Slider Auto-play Logic ---
  useEffect(() => {
    if (sliders.length === 0) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev === sliders.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [currentIndex, sliders]);

  // --- Modal Ads Auto-play Logic ---
  useEffect(() => {
    if (!showModal || allAds.length <= 1) return;
    if (adTimeoutRef.current) clearTimeout(adTimeoutRef.current);
    
    adTimeoutRef.current = setTimeout(() => {
      setAdIndex((prev) => (prev === allAds.length - 1 ? 0 : prev + 1));
    }, 4000); // Cycles every 4 seconds

    return () => clearTimeout(adTimeoutRef.current);
  }, [adIndex, showModal, allAds]);

  const handleAdClick = async (id) => {
    try {
      await axios.post(`${backendUrl}/api/admin/ads/click/${id}`);
    } catch (err) {
      console.error("Analytics error", err);
    }
  };

  if (loading) return <div className="max-w-[1400px] mx-auto px-4 py-6"><div className="w-full h-[450px] bg-gray-100 animate-pulse rounded-[3rem]" /></div>;

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-6">
      
<AnimatePresence>
  {showModal && allAds.length > 0 && (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        className="relative w-full max-w-[1000px] bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-[650px]"
      >
        {/* Close Button - Larger and easier to hit on mobile */}
        <button 
          onClick={() => setShowModal(false)}
          className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-3 bg-white/20 md:bg-slate-100/50 hover:bg-white backdrop-blur-xl rounded-2xl transition-all border border-white/30"
        >
          <FiX size={24} className="text-white md:text-slate-800 cursor-pointer" />
        </button>

        {/* 1. IMAGE SECTION: 35% height on mobile, 50% width on desktop */}
        <div className="w-full md:w-1/2 h-[35%] md:h-full relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img 
              key={adIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              src={`${backendUrl}/images/${allAds[adIndex].image}`} 
              className="w-full h-full object-cover"
              alt={allAds[adIndex].brandName}
            />
          </AnimatePresence>
          {/* Overlay for mobile readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
        </div>

        {/* 2. CONTENT SECTION: Scrollable if text is too long on mobile */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 md:p-16 flex flex-col justify-center bg-white overflow-y-auto relative">
          <div className="mb-3 md:mb-4 inline-block px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] md:text-[11px] font-black uppercase tracking-widest w-fit">
            Special Advertisement For You
          </div>
          
          <h3 className="text-slate-400 text-sm md:text-base font-bold uppercase tracking-tighter mb-1 md:mb-2">
            {allAds[adIndex].brandName}
          </h3>
          
          <h2 className="text-slate-900 text-2xl sm:text-3xl md:text-5xl font-black mb-4 md:mb-6 leading-tight tracking-tight">
            {allAds[adIndex].tagline}
          </h2>
          
          <p className="text-slate-500 text-sm md:text-base mb-6 md:mb-8 line-clamp-3 md:line-clamp-4 leading-relaxed">
            {allAds[adIndex].description || "Explore our latest collection and exclusive offers available for a limited time."}
          </p>

          {/* Location & Phone - Hidden on tiny screens if space is tight */}
          <div className="hidden sm:block space-y-2 md:space-y-3 mb-8 md:mb-10">
            {allAds[adIndex].address && (
              <div className="flex items-center gap-3 text-slate-600 text-xs md:text-sm font-medium">
                <FiMapPin className="text-indigo-500" size={16} /> {allAds[adIndex].address}
              </div>
            )}
            {allAds[adIndex].phone && (
              <div className="flex items-center gap-3 text-slate-600 text-xs md:text-sm font-medium">
                <FiPhone className="text-indigo-500" size={16} /> {allAds[adIndex].phone}
              </div>
            )}
          </div>

          {/* FOOTER ACTIONS: Stacked on mobile, side-by-side on desktop */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-6">
            <a 
              href={allAds[adIndex].link}
              onClick={() => handleAdClick(allAds[adIndex]._id)}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-800 text-white font-black py-4 md:py-5 px-8 md:px-10 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-900 transition-all shadow-lg text-xs md:text-sm uppercase tracking-widest"
            >
              Claim Offer <FiExternalLink />
            </a>
            
            {allAds.length > 1 && (
              <div className="flex justify-center gap-3">
                <button 
                  onClick={() => setAdIndex(prev => prev === 0 ? allAds.length - 1 : prev - 1)}
                  className="p-3 md:p-4 bg-slate-100 rounded-lg md:rounded-xl text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <FiChevronLeft size={20} />
                </button>
                <button 
                  onClick={() => setAdIndex(prev => prev === allAds.length - 1 ? 0 : prev + 1)}
                  className="p-3 md:p-4 bg-slate-100 rounded-lg md:rounded-xl text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )}
</AnimatePresence>

      {/* --- MAIN PAGE SLIDER --- */}
      <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl bg-slate-900 h-[280px] md:h-[550px]">
        <div 
          className="flex h-full transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {sliders.map((slide) => (
            <Link key={slide._id} to={slide.link || '/categories'} className="min-w-full h-full relative">
              <img src={`${backendUrl}/images/${slide.image}`} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-8 md:left-16 text-white max-w-2xl">
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  className="text-4xl md:text-7xl font-black tracking-tighter mb-6 leading-[0.9]"
                >
                  {slide.title}
                </motion.h2>
                <div className="bg-white text-slate-900 px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] inline-block shadow-xl">
                  Explore Now
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Main Slider Arrows */}
        <button 
          onClick={() => setCurrentIndex(prev => prev === 0 ? sliders.length - 1 : prev - 1)}
          className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white/30 backdrop-blur-2xl rounded-3xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all border border-white/20 shadow-2xl cursor-pointer"
        >
          <FiChevronLeft size={28}/>
        </button>
        <button 
          onClick={() => setCurrentIndex(prev => prev === sliders.length - 1 ? 0 : prev + 1)}
          className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white/30 backdrop-blur-2xl rounded-3xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all border border-white/20 shadow-2xl cursor-pointer"
        >
          <FiChevronRight size={28}/>
        </button>

        {/* Indicators */}
        <div className="absolute bottom-10 right-16 flex gap-3">
          {sliders.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 transition-all duration-500 rounded-full ${currentIndex === i ? 'w-12 bg-white' : 'w-2 bg-white/40'}`} 
            />
          ))}
        </div>
      </div>

    </div>
  );
};

export default TailwindCarousel;