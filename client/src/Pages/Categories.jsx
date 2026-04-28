// import React, { useEffect, useState } from 'react';
// import SubCategories from './SubCategories';
// import axios from 'axios';
// import { Filter, X, ChevronRight, IndianRupee, Tag, Circle, LayoutGrid } from 'lucide-react';

// const Categories = () => {
//   const categories = [
//     "All", "Footwear", "Watches", "Bluetooth", "Home", "Kitchen", 
//     "Fashion", "Gadgets", "Tools", "Books", "Mobile Phones", 
//     "Laptop & Computers", "Men's Clothing",
//   ];

//   const priceOptions = [
//     { label: "Under ₹1,000", value: 1000 },
//     { label: "₹1,000 - ₹2,500", value: 2500 },
//     { label: "₹2,500 - ₹5,000", value: 5000 },
//     { label: "₹5,000 - ₹10,000", value: 10000 },
//     { label: "Above ₹10,000", value: 100000 },
//   ];

//   const [selectCategory, setSelectCategory] = useState('All');
//   const [maxPrice, setMaxPrice] = useState(100000);
//   const [product, setProduct] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   // Dynamic Word Logic for Header (5-6 words)
//   const wordSet1 = ["Hot", "New", "Latest", "Top", "Best", "Viral"];
//   const wordSet2 = ["Arrivals", "Deals", "Trends", "Picks", "Styles", "Offers"];
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => setIndex((i) => (i + 1) % wordSet1.length), 2000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         // Ensure your backend URL is correct
//         const res = await axios.get("http://localhost:5000/admin/showproducts");
//         setProduct(res.data.product || []);
//       } catch (e) { 
//         console.error("Fetch Error:", e); 
//       } finally { 
//         setLoading(false); 
//       }
//     };
//     fetchProducts();
//   }, []);

//   const filterProducts = product.filter(p => {
//     const catMatch = selectCategory === 'All' || p.category === selectCategory;
//     const priceMatch = p.price <= maxPrice;
//     return catMatch && priceMatch;
//   });

//   return (
//     <div className="flex bg-slate-50 min-h-screen">
      
//       {/* --- SIDEBAR --- */}
//       {/* lg:top-24 provides the offset so it doesn't cover your Navbar */}
//       <aside 
//         className={`
//           fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 
//           lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)] 
//           flex flex-col transition-transform duration-300 
//           ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//         `}
//       >
//         {/* Sidebar Title - Stays Fixed at top of sidebar */}
//         <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
//           <div>
//             <h2 className="text-xl font-black text-slate-800 tracking-tight">Filters</h2>
//             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Refine your search</p>
//           </div>
//           <button className="lg:hidden p-2 hover:bg-slate-100 rounded-full" onClick={() => setIsSidebarOpen(false)}>
//             <X size={20}/>
//           </button>
//         </div>

//         {/* Scrollable Content inside Sidebar */}
//         <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-10">
          
//           {/* 1. PRICE FILTERS (Attractive Pills) */}
//           <section>
//             <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
//               <IndianRupee size={16} className="text-orange-500" /> Budget
//             </h3>
//             <div className="grid grid-cols-1 gap-2">
//               {priceOptions.map((opt, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setMaxPrice(opt.value)}
//                   className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border
//                     ${maxPrice === opt.value 
//                       ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-100' 
//                       : 'bg-white text-slate-600 border-slate-100 hover:border-orange-200 hover:bg-orange-50'}`}
//                 >
//                   {opt.label}
//                   {maxPrice === opt.value && <Circle size={8} fill="currentColor" />}
//                 </button>
//               ))}
//             </div>
            
//             {/* Custom Range Slider */}
//             <div className="mt-6 px-2">
//               <input 
//                 type="range" min="500" max="15000" step="500"
//                 value={maxPrice > 15000 ? 7500 : maxPrice}
//                 onChange={(e) => setMaxPrice(parseInt(e.target.value))}
//                 className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
//               />
//               <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400">
//                 <span>Min: ₹500</span>
//                 <span className="text-orange-600 font-bold">Max: ₹{maxPrice > 50000 ? "Any" : maxPrice.toLocaleString('en-IN')}</span>
//               </div>
//             </div>
//           </section>

//           {/* 2. DEPARTMENTS */}
//           <section>
//             <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
//               <Tag size={16} className="text-blue-600" /> Departments
//             </h3>
//             <div className="space-y-1">
//               {categories.map((cat, i) => (
//                 <button
//                   key={i}
//                   onClick={() => { setSelectCategory(cat); if(window.innerWidth < 1024) setIsSidebarOpen(false); }}
//                   className={`w-full flex items-center justify-between px-4 py-2 rounded-lg text-sm transition-all
//                     ${selectCategory === cat 
//                       ? 'bg-blue-50 text-blue-700 font-bold border-r-4 border-blue-600' 
//                       : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
//                 >
//                   {cat}
//                   {selectCategory === cat && <ChevronRight size={14} />}
//                 </button>
//               ))}
//             </div>
//           </section>
//         </div>
//       </aside>

//       {/* --- MAIN DISPLAY --- */}
//       <main className="flex-1 p-6 lg:p-10">
        
//         {/* Mobile Filter Toggle (Visible only on small screens) */}
//         <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm mb-6 font-bold text-sm text-slate-700">
//           <Filter size={18} className="text-orange-500"/> Filter Options
//         </button>

//         {/* Dynamic Heading Section */}
//         <div className="mb-10 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
//           <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter flex flex-wrap items-center gap-x-4">
//             <span className="text-orange-500 transition-all duration-500">{wordSet1[index]}</span>
//             <span className="text-blue-900">{wordSet2[index]}</span>
//           </h1>
//           <div className="flex items-center gap-4 mt-6">
//             <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-100 text-slate-700 rounded-full text-xs font-bold uppercase">
//               <LayoutGrid size={14}/> {selectCategory}
//             </div>
//             <div className="flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold uppercase">
//               <IndianRupee size={14}/> Under ₹{maxPrice.toLocaleString('en-IN')}
//             </div>
//           </div>
//         </div>

//         {/* Product Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//           {loading ? (
//             [1,2,3,4,5,6].map(n => <div key={n} className="h-80 bg-slate-200 animate-pulse rounded-3xl" />)
//           ) : filterProducts.length > 0 ? (
//             filterProducts.map((p) => <SubCategories key={p._id} product={p} />)
//           ) : (
//             <div className="col-span-full text-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-200">
//                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Filter size={32} className="text-slate-400"/>
//                </div>
//                <p className="text-slate-500 text-lg font-medium">No products match your filters.</p>
//                <button 
//                   onClick={() => {setSelectCategory('All'); setMaxPrice(100000);}} 
//                   className="mt-4 text-blue-600 cursor-pointer font-bold hover:underline"
//                >
//                   Reset all filters
//                </button>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Categories;

import React, { useEffect, useState } from 'react';
import SubCategories from './SubCategories';
import axios from 'axios';
import { Filter, X, ChevronRight, IndianRupee, Tag, Circle, LayoutGrid, RotateCcw } from 'lucide-react';

const Categories = () => {
  const categories = [
    "All", "Footwear", "Watches", "Bluetooth", "Home", "Kitchen", 
    "Fashion", "Gadgets", "Tools", "Books", "Mobile Phones", 
    "Laptop & Computers", "Men's Clothing",
  ];

  const priceOptions = [
    { label: "Under ₹1,000", value: 1000 },
    { label: "₹1,000 - ₹2,500", value: 2500 },
    { label: "₹2,500 - ₹5,000", value: 5000 },
    { label: "₹5,000 - ₹10,000", value: 10000 },
    { label: "Above ₹10,000", value: 100000 },
  ];

  const [selectCategory, setSelectCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [index, setIndex] = useState(0);
  const wordSet1 = ["Hot", "New", "Latest", "Top", "Best", "Viral"];
  const wordSet2 = ["Arrivals", "Deals", "Trends", "Picks", "Styles", "Offers"];

  useEffect(() => {
    const interval = setInterval(() => setIndex((i) => (i + 1) % wordSet1.length), 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/admin/showproducts");
        setProduct(res.data.product || []);
      } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    fetchProducts();
  }, []);

  // NEW: Helper function to handle mobile sidebar closing
  const handleFilterSelection = (type, value) => {
    if (type === 'category') setSelectCategory(value);
    if (type === 'price') setMaxPrice(value);
    
    // Close sidebar only on mobile devices
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const filterProducts = product.filter(p => {
    const catMatch = selectCategory === 'All' || p.category === selectCategory;
    const priceMatch = p.price <= maxPrice;
    return catMatch && priceMatch;
  });

  return (
    <div className="flex bg-slate-50 min-h-screen">
      
      {/* --- MOBILE OVERLAY (Professional Touch) --- */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[35] lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 
          lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)] 
          flex flex-col transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Filters</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Refine your search</p>
          </div>
          <button className="lg:hidden p-2 hover:bg-slate-100 rounded-full text-slate-400" onClick={() => setIsSidebarOpen(false)}>
            <X size={20}/>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-10">
          
          {/* 1. PRICE FILTERS */}
          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
              <IndianRupee size={16} className="text-orange-500" /> Budget
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {priceOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleFilterSelection('price', opt.value)} // Updated logic
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border
                    ${maxPrice === opt.value 
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-100' 
                      : 'bg-white text-slate-600 border-slate-100 hover:border-orange-200 hover:bg-orange-50'}`}
                >
                  {opt.label}
                  {maxPrice === opt.value && <Circle size={8} fill="currentColor" />}
                </button>
              ))}
            </div>
            
            <div className="mt-6 px-2">
              <input 
                type="range" min="500" max="15000" step="500"
                value={maxPrice > 15000 ? 7500 : maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                onMouseUp={() => window.innerWidth < 1024 && setIsSidebarOpen(false)} // Closes on slider release
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400">
                <span>Min: ₹500</span>
                <span className="text-orange-600 font-bold">Max: ₹{maxPrice > 50000 ? "Any" : maxPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </section>

          {/* 2. DEPARTMENTS */}
          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
              <Tag size={16} className="text-blue-600" /> Departments
            </h3>
            <div className="space-y-1">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => handleFilterSelection('category', cat)} // Updated logic
                  className={`w-full flex items-center justify-between px-4 py-2 rounded-lg text-sm transition-all
                    ${selectCategory === cat 
                      ? 'bg-blue-50 text-blue-700 font-bold border-r-4 border-blue-600' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  {cat}
                  {selectCategory === cat && <ChevronRight size={14} />}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Reset Footer */}
        <div className="p-4 border-t border-slate-50">
            <button 
                onClick={() => {setSelectCategory('All'); setMaxPrice(100000); handleFilterSelection();}}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-slate-400 hover:text-orange-500 transition-colors"
            >
                <RotateCcw size={14}/> Reset All
            </button>
        </div>
      </aside>

      {/* --- MAIN DISPLAY --- */}
      <main className="flex-1 p-6 lg:p-10 pt-24 lg:pt-10">
        
        {/* Mobile Filter Toggle */}
        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm mb-6 font-bold text-sm text-slate-700 active:scale-95 transition-transform">
          <Filter size={18} className="text-orange-500"/> Filter Options
        </button>

        {/* Dynamic Heading Section */}
        <div className="mb-10 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter flex flex-wrap items-center gap-x-4">
            <span className="text-orange-500 transition-all duration-500">{wordSet1[index]}</span>
            <span className="text-blue-900">{wordSet2[index]}</span>
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-black uppercase tracking-tighter">
              <LayoutGrid size={12}/> {selectCategory}
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-[10px] font-black uppercase tracking-tighter">
              <IndianRupee size={12}/> Under ₹{maxPrice.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {loading ? (
            [1,2,3,4,5,6].map(n => <div key={n} className="h-80 bg-slate-200 animate-pulse rounded-3xl" />)
          ) : filterProducts.length > 0 ? (
            filterProducts.map((p) => <SubCategories key={p._id} product={p} />)
          ) : (
            <div className="col-span-full text-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-200">
               <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Filter size={32} />
               </div>
               <p className="text-slate-500 text-lg font-medium">No matches found.</p>
               <button 
                  onClick={() => {setSelectCategory('All'); setMaxPrice(100000);}} 
                  className="mt-4 text-blue-600 font-bold hover:underline"
               >
                  Clear all filters
               </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Categories;