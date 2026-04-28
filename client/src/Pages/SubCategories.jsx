import axios from "axios";
import React, { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart, AiOutlineShoppingCart } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { Bounce, toast } from "react-toastify";

const SubCategories = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [favId, setFavId] = useState(null);
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const IMG_URL = "http://localhost:5000/images/";

  useEffect(() => {
    const checkWishlistStatus = async () => {
      if (user?._id && token) {
        try {
          const res = await axios.get(`http://localhost:5000/api/fav/${user._id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const found = res.data.find(item => item.productId === product._id || item.productId?._id === product._id);
          if (found) {
            setIsLiked(true);
            setFavId(found._id);
          }
        } catch (error) {
          console.error("Error checking wishlist:", error);
        }
      }
    };
    checkWishlistStatus();
  }, [product._id, user?._id, token]);

  const handleFavouriteToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user || !token) {
      toast.info("Please Login to use Wishlist", { transition: Bounce });
      return;
    }

    try {
      if (isLiked) {
        await axios.delete(`http://localhost:5000/api/fav/${favId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsLiked(false);
        setFavId(null);
        toast.info("Removed from Wishlist");
      } else {
        const res = await axios.post(`http://localhost:5000/api/fav`, 
          { userId: user._id, productId: product._id }, 
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setIsLiked(true);
        setFavId(res.data.favourite?._id || res.data._id);
        toast.success('❤️ Added to Wishlist!');
      }
    } catch (error) {
      toast.error("Failed to update wishlist");
      console.log(error);
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user || !token) {
      toast.error("Please Login first");
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/cart`, 
        { userId: user._id, productId: product._id }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`🛒 Added to Cart!`);
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user || !token) {
      toast.info("Please login to complete your purchase");
      return navigate('/signup');
    }

      const date = new Date();
      date.setDate(date.getDate() + 7);

      const formattedDate = date.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      navigate('/checkout', { 
        state: { 
          cart: [{
            _id: `direct_${product._id}`,
            productId: product,
            quantity: 1 
          }],
          total: product.price,
          deliveryDate: `${formattedDate}` 
        } 
      });
    };

  return (
    <div className="group relative bg-white rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full overflow-hidden">
      
      {/* Wishlist Button */}
      <button
        onClick={handleFavouriteToggle}
        className="absolute top-4 right-4 z-20 p-2.5 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:scale-110 active:scale-90 transition-all cursor-pointer border border-slate-100"
      >
        {isLiked ? (
          <AiFillHeart className="text-red-500 text-xl animate-bounce-short" /> 
        ) : (
          <AiOutlineHeart className="text-slate-400 text-xl hover:text-red-400" />
        )}
      </button>

      {/* Image Section */}
      <Link to={`/specificProduct/${product._id}`} className="block relative aspect-square bg-slate-50 overflow-hidden">
        <img
          src={`${IMG_URL}${product.image}`}
          alt={product.name}
          className="object-contain h-full w-full p-8 transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </Link>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-tighter rounded">
              {product.category}
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price and Cart */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 block mb-[-4px]">Best Price</span>
            <span className="text-2xl font-black text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
          </div>
          <button 
            onClick={handleAddToCart}
            className="p-3.5 bg-slate-900 text-white rounded-2xl hover:bg-orange-500 transition-all duration-300 shadow-lg shadow-slate-200 active:scale-95"
          >
            <AiOutlineShoppingCart size={22} />
          </button>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleBuyNow}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-sm font-black tracking-wide cursor-pointer transition-all active:scale-[0.98] shadow-lg shadow-blue-100"
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
};

export default SubCategories;