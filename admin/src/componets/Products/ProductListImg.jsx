import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductListImg = () => {
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 1. Split search into two states: Immediate input vs Debounced term
  const [searchTerm, setSearchTerm] = useState(""); 
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // 2. Debounce Logic: Updates debouncedSearch only after 800ms of no typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 800);

    return () => clearTimeout(handler); // Cleanup if user types again before 800ms
  }, [searchTerm]);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/admin/showproducts");
        setProduct(res.data.product || res.data || []); 
      } catch (error) {
        console.error('Error Fetching Products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 3. Filter using the DEBOUNCED term
  const filteredProducts = product.filter((item) => {
    const nameMatch = item.name?.toLowerCase().includes(debouncedSearch.toLowerCase());
    const categoryMatch = item.category?.toLowerCase().includes(debouncedSearch.toLowerCase());
    return nameMatch || categoryMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">Product Inventory</h2>
            <p className="text-gray-500 mt-1">Manage and monitor your store products</p>
          </div>
          
          <div className="bg-white p-2 shadow-sm rounded-lg flex items-center border border-gray-200">
             <span className="px-3 text-blue-600 font-bold">{product.length}</span>
             <span className="text-gray-400 text-sm pr-3 border-r">Total Items</span>
             <button 
                onClick={() => navigate('/add-product')}
                className="ml-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm transition-all cursor-pointer"
             >
                + Add New
             </button>
          </div>
        </div>

        {/* Search Bar UI */}
        <div className="mb-8 relative max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search by name or category..."
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all"
            value={searchTerm} // Controlled by searchTerm for instant typing feel
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {/* Subtle indicator that debouncing is happening */}
          {searchTerm !== debouncedSearch && (
            <div className="absolute right-3 top-3.5">
               <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-500 font-medium">Fetching inventory...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-xl">No products found matching "{debouncedSearch}"</p>
            <button 
                onClick={() => setSearchTerm("")}
                className="mt-4 text-blue-600 hover:underline cursor-pointer"
            >
                Clear search
            </button>
          </div>
        ) : (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListImg;