import React, { useEffect, useState, useRef } from "react"; // Added useRef
import ProductCard from "./ProductCard";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const ProductList = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || "";
  
  // 1. Create a ref for the product section
  const scrollRef = useRef(null);

  const [isLogin, setIsLogin] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    setIsLogin(!!token);
  }, [token]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/admin/showproducts");
        setAllProducts(res.data.product);
        setFilteredProducts(res.data.product);
      } catch (error) {
        console.log("Error Fetching Products ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 2. Scroll to this section whenever a search is performed
  useEffect(() => {
    if (searchQuery && scrollRef.current) {
      scrollRef.current.scrollIntoView({ 
        behavior: "smooth", 
        block: "start" 
      });
    }
  }, [searchQuery]); // Runs every time 'search' in URL changes

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProducts(allProducts);
    } else {
      const filtered = allProducts.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, allProducts]);
  

  return (
    /* 3. Attach the ref to the main container */
    <div ref={scrollRef} className="py-16 bg-[#f8f9fa] min-h-screen px-4 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Top Products"}
          </h2>
          <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {filteredProducts.length > 0 ? (
              <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((item) => (
                  <ProductCard key={item._id} product={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 font-bold text-xl">No products found matching "{searchQuery}"</p>
                <button 
                  onClick={() => navigate('/')} 
                  className="mt-4 text-blue-600 underline font-bold cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}

        {!searchQuery && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => {
                navigate(!isLogin ? "/signup" : "/categories");
                window.scrollTo(0, 0);
              }}
              className="group flex items-center gap-2 text-blue-600 font-bold text-lg hover:text-blue-800 transition-all cursor-pointer"
            >
              Explore more 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;