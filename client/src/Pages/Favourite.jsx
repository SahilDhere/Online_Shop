import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Importing Icons
import { FiHeart, FiTrash2, FiShoppingBag, FiArrowRight, FiInfo } from "react-icons/fi";
import { HiOutlineEmojiSad } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const Favourite = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchCartItems = async () => {
    if (!user || !token) {
      toast.error("Please login to view Favourites!", { transition: Bounce });
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get(`http://localhost:5000/api/fav/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data);
    } catch (error) {
      console.error("Error fetching items", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const handleRemoveCart = async (cartItemId) => {
    try {
      await axios.delete(`http://localhost:5000/api/fav/${cartItemId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCartItems(cartItems.filter(item => item._id !== cartItemId));
      toast.success(`Removed from Wishlist`, { 
        icon: "🗑️", 
        transition: Bounce,
        autoClose: 1500 
      });
    } catch (error) {
      toast.error("Failed to remove item.", {position:"top-right", autoClose:1500});
      console.log(error);
    }
  };

  // --- NEW HANDLER FOR BUY NOW ---
  const handleBuyNow = (item) => {
    // We construct the delivery range to keep it consistent with your Cart logic
    const today = new Date();
    const deliveryEnd = new Date();
    deliveryEnd.setDate(today.getDate() + 9);
    const optionsShort = { day: 'numeric', month: 'short' };
    const optionsLong = { day: 'numeric', month: 'short', year: 'numeric' };
    const deliveryRange = `${today.toLocaleDateString('en-IN', optionsShort)} - ${deliveryEnd.toLocaleDateString('en-IN', optionsLong)}`;

    // Navigating to checkout with the specific item details
    navigate('/checkout', { 
      state: { 
        cart: [{ ...item, quantity: 1 }], // Wrap in array to match checkout expectations
        total: item.productId.price, 
        deliveryDate: deliveryRange 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] pb-20">
      <ToastContainer limit={3} />

      {/* Modern Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-12 mb-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-black text-gray-900 flex items-center justify-center md:justify-start gap-3 tracking-tight">
              <FiHeart className="text-red-500 fill-red-500 animate-pulse" /> 
              My Wishlist
            </h1>
            <p className="text-gray-500 mt-2 font-medium">
              Saved for later? {cartItems.length} items are currently here.
            </p>
          </div>
          <button 
            onClick={() => navigate("/categories")}
            className="text-sm font-bold text-blue-600 hover:text-blue-800 transition flex items-center gap-1 cursor-pointer"
          >
            Continue Shopping <FiArrowRight />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-white rounded-3xl p-4 border border-gray-100 shadow-sm">
                <div className="bg-gray-200 aspect-square rounded-2xl mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 max-w-2xl mx-auto animate-fadeIn">
            <div className="bg-blue-50 p-6 rounded-full mb-6 text-blue-500">
              <HiOutlineEmojiSad size={80} />
            </div>
            <h3 className="text-2xl font-black text-gray-800">Your wishlist is empty</h3>
            <p className="text-gray-500 mt-2 mb-8 text-center px-10">
              Explore our latest collection and save your favorite pieces here!
            </p>
            <button
              onClick={() => navigate("/categories")}
              className="group flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black cursor-pointer transition-all transform active:scale-95 shadow-lg"
            >
              Start Shopping <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="group relative bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 flex flex-col"
              >
                {/* Image Section */}
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={`http://localhost:5000/images/${item.productId.image}`}
                    alt={item.productId.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  <button 
                    onClick={() => handleRemoveCart(item._id)}
                    className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-2xl text-red-500 shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:text-white transform translate-y-2 group-hover:translate-y-0 cursor-pointer"
                    title="Remove from Wishlist"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>

                {/* Details Section */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {item.productId.category}
                      </span>
                      <span className="text-lg font-black text-gray-900">
                        ₹{item.productId.price.toLocaleString()}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                      {item.productId.name}
                    </h3>
                  </div>
                  
                  <p className="text-gray-500 text-xs line-clamp-2 mb-6 leading-relaxed">
                    {item.productId.description}
                  </p>

                  {/* Actions */}
                  <div className="mt-auto">
                    {/* Updated Buy Now Button */}
                    <button 
                      onClick={() => handleBuyNow(item)}
                      className="w-full bg-blue-600 text-white py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95 cursor-pointer"
                    >
                      <FiShoppingBag size={18} /> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favourite;