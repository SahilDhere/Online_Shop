import React, { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import axios from "axios";
import { toast, Bounce } from 'react-toastify';

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);
  const [favId, setFavId] = useState(null); // Store the ID needed for deletion
  
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleBuyNow = (e) => {
      e.preventDefault();

      if (!user || !token) {
        toast.error("Please login first!",{ autoClose:1500});
        return;
      }

      const item = {
        productId: product,
        quantity: 1
      };

      const total = product.price;

      navigate('/checkout', {
        state: {
          cart: [item],
          total: total,
          deliveryDate: new Date().toLocaleDateString()
        }
      });
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user || !token) {
      toast.error("Please login to add items to cart");
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/cart`, {
        userId: user?._id,
        productId: product._id,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`🛒 Added to Cart!`, { position: "top-right", autoClose: 1500 });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add to cart!");
    }
  };

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user || !token) {
      toast.error("Please Login First!", { position: "top-right", autoClose: 1500 });
      return;
    }

    try {
      if (!liked) {
        // ADD TO WISHLIST
        const res = await axios.post(`http://localhost:5000/api/fav`, {
          userId: user._id,
          productId: product._id
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });

        // Assuming your backend returns the created favorite object with an _id
        setFavId(res.data._id || res.data.favorite?._id); 
        setLiked(true);
        console.log("Like clicked!"); // Does this show in console?
        toast.success(`❤️ Added to Wishlist!`, { position: "top-right", autoClose: 1500 });
      } else {

        const idToDelete = favId || product._id; 
        
        await axios.delete(`http://localhost:5000/api/fav/${idToDelete}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setLiked(false);
        setFavId(null);
        toast.info(`💔 Removed from Wishlist!`, { position: "top-right", autoClose: 1500 });
      }
    } catch (error) {
    console.error("FULL ERROR OBJECT:", error); // Check this in F12 console
      console.log("Error Response Data:", error.response?.data);
      toast.error(error.response?.data?.message || "Action failed!");
        }
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full overflow-hidden">
      <Link to={`/specificProduct/${product._id}`} className="relative block aspect-square overflow-hidden bg-gray-50">
        <img
          src={`http://localhost:5000/images/${product.image}`}
          alt={product.name}
          className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
        />
        <button
          type="button"
          onClick={handleLike}
          className="absolute top-3 right-3 p-2 cursor-pointer bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-all z-10"
        >
          {liked ? (
            <AiFillHeart className="text-red-500 text-xl animate-pulse" />
          ) : (
            <AiOutlineHeart className="text-gray-400 text-xl hover:text-red-500" />
          )}
        </button>
      </Link>

      <div className="p-4 flex flex-col flex-grow text-left">
        <div className="mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-0.5 rounded">
            {product.category}
          </span>
        </div>
        
        <Link to={`/specificProduct/${product._id}`}>
          <h3 className="text-gray-800 font-semibold text-base line-clamp-1 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-500 text-xs mt-1 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            onClick={handleAddToCart}
            className="bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            ADD TO CART
          </button>
          <button 
            onClick={handleBuyNow}
           className="bg-gray-900 hover:bg-black text-white text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer">
            BUY NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;