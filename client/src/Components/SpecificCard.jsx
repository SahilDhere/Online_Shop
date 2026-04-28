import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AiOutlineHeart, AiFillHeart, AiOutlineShoppingCart, AiOutlineArrowLeft, AiOutlineInfoCircle } from "react-icons/ai";
import { BsLightningFill, BsShieldCheck, BsTruck, BsArrowRepeat, BsCashStack } from "react-icons/bs";
import { Bounce, toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SpecificCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [liked, setLiked] = useState(false);
  const [favId, setFavId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const IMG_URL = "http://localhost:5000/images/";

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/product/${id}`);
        setProduct(res.data);

        if (user && token) {
          const favRes = await axios.get(`http://localhost:5000/api/fav/${user._id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const existingFav = favRes.data.find(item => (item.productId?._id || item.productId) === id);
          if (existingFav) {
            setLiked(true);
            setFavId(existingFav._id);
          } else {
            setLiked(false);
          }
        }

        const all = await axios.get("http://localhost:5000/admin/showproducts");
        setAllProducts(all.data.product);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    };
    fetchProductData();
  }, [id]);

  useEffect(() => {
    if (product && allProducts.length > 0) {
      const filtered = allProducts.filter(p => p.category === product.category && p._id !== id);
      setRelatedProducts(filtered.slice(0, 5));
    }
  }, [product, allProducts, id]);

  const checkLogin = () => {
    if (!user || !token) {
      toast.error("Please Login First", { position: "top-right", theme: "colored" });
      return false;
    }
    return true;
  };

  const handleLike = async () => {
    if (!checkLogin()) return;
    try {
      if (!liked) {
        const res = await axios.post(`http://localhost:5000/api/fav`, 
          { userId: user._id, productId: product._id },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setLiked(true);
        setFavId(res.data.favItem?._id || res.data._id); 
        toast.success("❤️ Added to Wishlist");
      } else {
        await axios.delete(`http://localhost:5000/api/fav/${favId || product._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLiked(false);
        setFavId(null);
        toast.info("💔 Removed from Wishlist");
      }
    } catch (error) { toast.error("Action failed"); 
      console.log(error);
    }
  };

  const handleAddToCart = async () => {
    if (!checkLogin()) return;
    try {
      await axios.post(`http://localhost:5000/api/cart`,
        { userId: user._id, productId: product._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("🛒 Added to Cart!");
    } catch (error) { toast.error("Already present into Cart"); 
      console.log(error);
    }
  };


  const getDeliveryRange = () => {
    const today = new Date();
    const deliveryEnd = new Date();
    deliveryEnd.setDate(today.getDate() + 9);
    const optionsShort = { day: 'numeric', month: 'short' };
    const optionsLong = { day: 'numeric', month: 'short', year: 'numeric' };
    return `${today.toLocaleDateString('en-IN', optionsShort)} - ${deliveryEnd.toLocaleDateString('en-IN', optionsLong)}`;
  };

  const formattedDeliveryDate = getDeliveryRange();


  if (!product) return <div className="h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="bg-white min-h-screen pt-24 pb-12 font-sans">
      <ToastContainer position="top-right" autoClose={1500} transition={Bounce} hideProgressBar />

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Main Product Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* 1. Left: Image Gallery */}
          <div className="lg:w-[35%]">
            <div className="sticky top-28 border border-gray-100 rounded-xl p-4 flex flex-col items-center">
               <img
                  src={`${IMG_URL}${product.image}`}
                  alt={product.name}
                  className="w-full max-h-[500px] object-contain hover:scale-105 transition-transform duration-500"
                />
                <button onClick={handleLike} className="mt-4 flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-red-500 transition-colors">
                    {liked ? <AiFillHeart className="text-red-500 cursor-pointer" size={24} /> : <AiOutlineHeart size={24} />} Add to Wishlist
                </button>
            </div>
          </div>

          {/* 2. Middle: Content */}
          <div className="lg:w-[40%] flex flex-col gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-medium text-gray-900 leading-tight mb-2">
                {product.name} - {product.category}
              </h1>
              <p className="text-blue-600 text-sm font-medium hover:underline cursor-pointer">Visit the store</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-orange-500 text-white text-[10px] px-2 py-0.5 font-bold">#1 Best Seller</span>
                <span className="text-gray-400 text-sm">in {product.category}</span>
              </div>
            </div>

            <hr className="border-gray-100" />

            <div className="flex flex-col">
              <div className="flex items-baseline gap-3">
                <span className="text-red-600 text-2xl font-light">-20%</span>
                <span className="text-3xl font-semibold">₹{product.price}</span>
              </div>
              <p className="text-gray-500 text-sm">M.R.P.: <span className="line-through">₹{Math.floor(product.price * 1.2)}</span></p>
              <p className="text-xs text-gray-600 font-bold mt-1">Inclusive of all taxes</p>
            </div>

            {/* Offers Grid */}
            <div className="grid grid-cols-2 gap-3 mt-4">
               <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                  <p className="text-xs font-bold mb-1">Cashback</p>
                  <p className="text-[11px] text-gray-600">Get up to ₹50 cashback on UPI</p>
               </div>
               <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                  <p className="text-xs font-bold mb-1">Partner Offers</p>
                  <p className="text-[11px] text-gray-600">Get GST invoice and save up to 18%</p>
               </div>
            </div>

            {/* Icons row */}
            <div className="flex justify-between items-start py-6 border-y border-gray-100 mt-4 text-center">
                <div className="flex flex-col items-center gap-2 max-w-[70px]">
                    <div className="p-2 bg-slate-50 rounded-full text-blue-600"><BsTruck size={20}/></div>
                    <p className="text-[10px] font-semibold">Free Delivery</p>
                </div>
                <div className="flex flex-col items-center gap-2 max-w-[70px]">
                    <div className="p-2 bg-slate-50 rounded-full text-blue-600"><BsArrowRepeat size={20}/></div>
                    <p className="text-[10px] font-semibold">10 days Replacement</p>
                </div>
                <div className="flex flex-col items-center gap-2 max-w-[70px]">
                    <div className="p-2 bg-slate-50 rounded-full text-blue-600"><BsShieldCheck size={20}/></div>
                    <p className="text-[10px] font-semibold">Warranty Policy</p>
                </div>
                <div className="flex flex-col items-center gap-2 max-w-[70px]">
                    <div className="p-2 bg-slate-50 rounded-full text-blue-600"><BsCashStack size={20}/></div>
                    <p className="text-[10px] font-semibold">Pay on Delivery</p>
                </div>
            </div>

            <div className="mt-4">
               <h3 className="font-bold text-sm mb-2 uppercase text-gray-400">About this item</h3>
               <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          </div>

          {/* 3. Right: Buy Box */}
          <div className="lg:w-[25%]">
            <div className="border border-gray-200 rounded-2xl p-6 sticky top-28 flex flex-col gap-4 shadow-sm">
                <div>
                   <span className="text-2xl font-medium">₹{product.price}.00</span>
                   <p className="text-sm text-blue-600 mt-2 font-semibold">FREE delivery <span className="text-gray-900">{formattedDeliveryDate}</span> on your first order.</p>
                </div>

                <div className="flex items-center gap-2 text-green-700 font-bold text-lg">
                   In Stock
                </div>

                <div className="flex flex-col gap-3 mt-2">
                    <button onClick={handleAddToCart} className="w-full bg-[#FFD814] hover:bg-[#F7CA00] py-3 rounded-full text-sm font-medium shadow-sm active:scale-95 transition-all cursor-pointer">
                        Add to Cart
                    </button>
                    <button
                    //  onClick={() => {
                    //     if(!checkLogin()) return;
                    //     navigate('/checkout', { state: { cart: [{ productId: product, quantity: 1 }], total: product.price + (product.price * 0.18) } });
                    // }}
                    onClick={() => {
                      if(!checkLogin()) return;
                      
                      navigate('/checkout', { 
                        state: { 
                          cart: [{ productId: product, quantity: 1 }], 
                          total: product.price,
                          // PASSING THE DATE HERE
                          deliveryDate: formattedDeliveryDate 
                        } 
                      });
                    }}
                     className="w-full bg-[#FFA41C] hover:bg-[#FA8914] py-3 rounded-full text-sm font-medium shadow-sm active:scale-95 transition-all cursor-pointer">
                        Buy Now
                    </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                    <BsShieldCheck className="text-gray-400"/> Secure transaction
                </div>
                
                <hr className="border-gray-100 my-2" />
                
                <button onClick={() => navigate(-1)} className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer">
                   <AiOutlineArrowLeft/> Back to results
                </button>
            </div>
          </div>

        </div>

        {/* Similar Products Section */}
        <div className="mt-20 pt-10 border-t border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-8">Customers who viewed this item also viewed</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {relatedProducts.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate(`/specificProduct/${item._id}`)}
                className="group cursor-pointer flex flex-col gap-2"
              >
                <div className="aspect-square bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center p-6">
                  <img
                    src={`${IMG_URL}${item.image}`}
                    alt={item.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h4 className="text-sm font-medium text-blue-600 hover:text-orange-600 hover:underline line-clamp-2 leading-tight">
                    {item.name}
                </h4>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">₹{item.price}</span>
                    <span className="text-xs text-gray-400 line-through">₹{Math.floor(item.price * 1.2)}</span>
                </div>
                <span className="text-xs text-green-700 font-bold">Save 20%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SpecificCard;