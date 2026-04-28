import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SubCategory from '../../componets/Products_with_Accesories/SubCategory';
import { FiGrid, FiFilter, FiX } from 'react-icons/fi';

const Category = () => {
  const categories = [
    "All", "Footwear", "Watches", "Bluetooth", "Home", "Kitchen", 
    "Fashion", "Gadgets", "Tools", "Books", "Mobile Phones", 
    "Laptop & Computers", "Men's Clothing", "Sunglasses", 
    "Furniture", "Perfumes"
  ];

  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectCategory, setSelectCategory] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Sidebar State

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/admin/showproducts");
        setProduct(res.data.product || []);
      } catch (error) {
        console.error('Error Fetching Products ', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filterProducts = selectCategory === 'All'
    ? product
    : product.filter(p => p.category === selectCategory);

  // Helper to handle category selection and close sidebar on mobile
  const handleCategorySelect = (cat) => {
    setSelectCategory(cat);
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-20 relative overflow-x-hidden">
      
      {/* --- MOBILE SIDEBAR DRAWER --- */}
      <div className={`fixed inset-0 z-50 transition-visibility duration-300 ${isSidebarOpen ? "visible" : "invisible"}`}>
        {/* Backdrop overlay */}
        <div 
          className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0"}`} 
          onClick={() => setIsSidebarOpen(false)}
        />
        
        {/* Sidebar Content */}
        <div className={`absolute left-0 top-0 bottom-0 w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-out transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} flex flex-col`}>
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Filters</h2>
            <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <FiX size={20} className="text-slate-500" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Categories</p>
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => handleCategorySelect(cat)}
                className={`w-full text-left px-5 py-4 rounded-2xl text-[14px] font-bold transition-all
                  ${selectCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                    : 'bg-white text-slate-600 hover:bg-slate-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* --- END SIDEBAR --- */}

      {/* Header Area */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-30 pt-6 pb-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200">
                <FiGrid size={18} />
              </div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
            </div>

            {/* Mobile Filter Toggle Button */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg active:scale-95 transition-all"
            >
              <FiFilter size={16} />
              Filter
            </button>
          </div>

          {/* Horizontal Scroller (Hidden on Mobile, or kept as a shortcut) */}
          <div className="relative group hidden md:block">
            <div className="overflow-x-auto no-scrollbar pb-2">
              <div className="flex flex-wrap gap-2.5 w-full">
                {categories.map((cat, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectCategory(cat)}
                    className={`px-6 py-2.5 rounded-2xl text-[13px] font-bold transition-all duration-300 border
                      ${selectCategory === cat
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-200 -translate-y-0.5'
                        : 'bg-slate-50 text-slate-500 border-transparent hover:bg-blue-50 hover:text-blue-600'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex items-center justify-between mb-8 border-l-4 border-blue-600 pl-4">
            <div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight capitalize">
                    {selectCategory}
                </h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
                    Showing {filterProducts.length} Results
                </p>
            </div>
        </div>

        {/* Product Grid Logic */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 bg-slate-100 animate-pulse rounded-[2.5rem]"></div>
            ))}
          </div>
        ) : filterProducts.length === 0 ? (
          <div className="py-32 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 mx-4">
            <p className="text-slate-400 font-bold text-lg">No products found in "{selectCategory}"</p>
            <button 
                onClick={() => setSelectCategory('All')}
                className="mt-4 text-blue-600 font-black text-sm hover:underline"
            >
                Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
            {filterProducts.map((p, index) => (
              <div key={p._id || index} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                <SubCategory product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;