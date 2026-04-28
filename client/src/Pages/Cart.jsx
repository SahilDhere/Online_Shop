import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { 
  FiTrash2, FiArrowLeft, FiPlus, FiMinus, FiShield, 
  FiTruck, FiRotateCcw, FiTag, FiChevronDown, FiChevronUp, 
  FiMapPin, FiChevronsDown
} from 'react-icons/fi';
import 'react-toastify/dist/ReactToastify.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const fetchCartItems = async () => {
    if (!user || !token) return setLoading(false);
    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data.map(item => ({ ...item, quantity: 1 })));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCartItems(); }, []);

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => 
      item._id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Removed from cart");
      setCartItems(prev => prev.filter(item => item._id !== id));
    } catch (e) { 
      toast.error("Error removing item"); 
      console.log(e);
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

  const deliveryRange = getDeliveryRange();

  // Updated Global Totals - Shows actual values from database
  const finalOrderAmount = cartItems.reduce((acc, item) => acc + (item.productId.price * item.quantity), 0);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-blue-600 animate-pulse text-2xl">Updating Your Bag...</div>;

  return (
    <div className="min-h-screen bg-[#f1f3f6] pb-10 pt-6 px-4 font-sans text-gray-800">
      <ToastContainer limit={1} />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-4">
          {/* Header */}
          <div className="bg-white p-4 shadow-sm flex items-center justify-between rounded-sm">
            <div className="flex items-center gap-4">
               <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition"><FiArrowLeft size={20}/></button>
               <h2 className="font-bold text-lg">My Cart ({cartItems.length})</h2>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
              <div className="p-1.5 bg-gray-100 rounded-md"><FiMapPin className="text-orange-500 animate-bounce" /></div>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] uppercase font-black text-gray-400">Your Location</span>
                <span className="font-bold text-gray-800 cursor-pointer flex items-center">India, Asia <FiChevronsDown className="ml-1 text-blue-600" /></span>
              </div>
            </div>
          </div>

          {cartItems.map((item) => {
            // Updated Item Calculations - Shows actual values
            const itemFinalPrice = item.productId.price * item.quantity;
            
            // GST Breakdown
            const itemBasePrice = itemFinalPrice / 1.18;
            const itemGST = itemFinalPrice - itemBasePrice;

            return (
              <div key={item._id} className="bg-white shadow-sm rounded-sm border border-gray-100">
                <div className="p-5 flex gap-6">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
                    <img src={`http://localhost:5000/images/${item.productId.image}`} className="w-full h-full object-contain" alt="product" />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-lg hover:text-blue-600 cursor-pointer">{item.productId.name}</h3>
                        <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">Seller: <span className="text-blue-600 font-medium">Cloudtail India</span></p>
                      </div>
                      <button onClick={() => handleRemove(item._id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all group">
                        <FiTrash2 size={20} className="group-active:scale-90 cursor-pointer" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-2xl font-bold">₹{itemFinalPrice.toLocaleString()}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-6">
                      <div className="flex items-center border border-gray-300 rounded-sm">
                        <button onClick={() => updateQuantity(item._id, -1)} className="px-3 py-1 hover:bg-gray-100 transition"><FiMinus size={10}/></button>
                        <span className="px-4 font-bold text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, 1)} className="px-3 py-1 hover:bg-gray-100 transition"><FiPlus size={10}/></button>
                      </div>

                      <button onClick={() => setExpandedId(expandedId === item._id ? null : item._id)} className="text-sm font-bold cursor-pointer flex items-center gap-1 text-blue-600 hover:text-blue-700">
                        {expandedId === item._id ? <><FiChevronUp /> Show Less</> : <><FiChevronDown /> More Offers & Details</>}
                      </button>
                    </div>
                  </div>
                </div>

                {expandedId === item._id && (
                  <div className="bg-gray-50 p-5 border-t border-dashed border-gray-200">
                    {/* Offers Grid */}
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <span className="block font-bold text-sm text-gray-800 mb-1">Cashback</span>
                        <p className="text-xs text-gray-500">Get up to ₹50 cashback on UPI payments via Amazon Pay.</p>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <span className="block font-bold text-sm text-gray-800 mb-1">Partner Offers</span>
                        <p className="text-xs text-gray-500">Get GST invoice and save up to 18% for business. <span className="text-blue-600 font-bold cursor-pointer">Details</span></p>
                      </div>
                    </div>

                    {/* Feature Icons */}
                    <div className="flex justify-between items-start gap-2 mb-8 px-2">
                      {[
                        { icon: <FiTruck size={22} />, label: "Free Delivery" },
                        { icon: <FiRotateCcw size={22} />, label: "10 Days Replacement" },
                        { icon: <FiShield size={22} />, label: "Warranty Policy" },
                        { icon: <FiTag size={22} />, label: "Pay on Delivery" }
                      ].map((feat, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center w-1/4 group">
                          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            {feat.icon}
                          </div>
                          <span className="text-[10px] md:text-xs font-semibold text-gray-600 leading-tight">{feat.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Corrected Pricing Breakdown */}
                    <div className="grid md:grid-cols-2 gap-6 border-t border-gray-200 pt-6">
                      <div className="space-y-2 border-r border-gray-200 pr-4">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pricing & Taxes</p>
                        <div className="flex justify-between text-sm">
                          <span>Base Price</span> <span>₹{itemBasePrice.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between text-sm font-medium">
                          <span>GST (18% Included)</span> <span className="text-gray-600">₹{itemGST.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="flex justify-between text-lg font-black border-t pt-2 mt-2">
                          <span>Final Price</span> <span className="text-blue-600">₹{itemFinalPrice.toLocaleString()}</span>
                        </div>
                        <button 
                          onClick={() => navigate('/checkout', { state: { cart: [item], total: itemFinalPrice, deliveryDate: deliveryRange } })}
                          className="w-full mt-3 bg-[#ff9f00] text-white py-2 font-bold rounded-sm text-sm uppercase shadow-sm"
                        >
                          Buy This Item Only
                        </button>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Policies & Bank Offers</p>
                        <div className="flex items-center gap-3 text-xs">
                          <FiRotateCcw className="text-orange-500" /> <span>10 Days Replacement Policy</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <FiTruck className="text-green-600" /> <span>Delivery by <span className="font-bold">{deliveryRange}</span></span>
                        </div>
                        <div className="flex items-start gap-3 text-xs text-gray-600 bg-white p-3 border border-blue-100 rounded-lg">
                          <FiTag className="text-blue-500 mt-1 flex-shrink-0" />
                          <span>Bank Offer: Get Instant Discount on SBI Credit Cards. <span className="text-blue-600 font-bold cursor-pointer underline">T&C Apply</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow-sm rounded-sm sticky top-4 border border-gray-100">
            <h3 className="text-gray-400 font-bold uppercase p-4 border-b text-xs">Price Details</h3>
            <div className="p-5 space-y-4">
              <div className="flex justify-between">
                <span>Price ({cartItems.length} items)</span>
                <span>₹{finalOrderAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="text-green-600 font-bold uppercase text-xs">Free</span>
              </div>
              <div className="border-t border-dashed pt-4 flex justify-between items-center text-xl font-bold">
                <span>Total Amount</span>
                <span className="text-blue-600">₹{finalOrderAmount.toLocaleString()}</span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <button 
                onClick={() => navigate('/checkout', { state: { cart: cartItems, total: finalOrderAmount, deliveryDate: deliveryRange} })}
                className="w-full bg-[#fb641b] text-white py-4 rounded-sm font-bold text-lg hover:bg-[#e65a16] transition uppercase tracking-wide shadow-md cursor-pointer"
              >
                Place Order
              </button>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 text-gray-400 p-2">
            <FiShield size={24} className="flex-shrink-0" />
            <p className="text-[10px] font-bold uppercase leading-tight">100% Safe Payments | Genuine Products Only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;