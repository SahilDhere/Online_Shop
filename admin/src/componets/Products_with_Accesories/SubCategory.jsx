import React from "react";
import { FiEdit3, FiTrash2, FiTag } from "react-icons/fi";
import { Link } from 'react-router-dom';

const SubCategory = ({ product }) => {
  return (
    <div className="group bg-white rounded-[2.5rem] border border-slate-100 hover:border-blue-100 transition-all duration-500 overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] flex flex-col relative">
      
      {/* Top Action Overlay */}
      <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <Link 
          to={`/editproduct/${product._id}`} 
          className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-blue-600 shadow-sm hover:bg-blue-600 hover:text-white transition-all"
        >
          <FiEdit3 size={18} />
        </Link>
        <Link 
          to={`/deleteproduct/${product._id}`} 
          className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-red-500 shadow-sm hover:bg-red-500 hover:text-white transition-all"
        >
          <FiTrash2 size={18} />
        </Link>
      </div>

      {/* Image Section */}
      <div className="w-full aspect-[4/5] overflow-hidden bg-slate-50">
        <img
          src={`http://localhost:5000/images/${product.image}`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Details Section */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                <FiTag size={10} /> {product.category}
            </span>
        </div>
        
        <h3 className="text-lg font-black text-slate-900 mb-2 truncate group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-6 font-medium">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Price</p>
            <span className="text-xl font-black text-slate-900 italic">₹{product.price}</span>
          </div>
          <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
             Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubCategory;