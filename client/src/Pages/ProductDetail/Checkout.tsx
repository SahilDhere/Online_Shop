import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { 
  FiArrowLeft, FiCreditCard, FiLock, FiCheckCircle, 
  FiTruck, FiMapPin, FiBox, FiDollarSign, FiRotateCcw, FiTag, FiChevronRight, FiShield, FiX 
} from 'react-icons/fi';
import { toast, Bounce, ToastContainer } from 'react-toastify';

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);
  
  const [cartItems, setCartItems] = useState(state?.cart || []);
  const [totalPrice, setTotalPrice] = useState(state?.total || 0);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    if (!state || !state.cart) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || !state.cart) return null;

  const handleRemoveItem = (itemId) => {
    const updatedCart = cartItems.filter(item => item._id !== itemId);
    const newTotal = updatedCart.reduce((acc, item) => 
      acc + (item.productId.price * item.quantity), 0
    );
    setCartItems(updatedCart);
    setTotalPrice(newTotal);

    toast.error("Item removed from review", { 
      position: "bottom-right",
      autoClose: 2000,
      theme: "colored"
    });

    if (updatedCart.length === 0) {
      navigate(-1);
    }
  };

  const confirmCancel = () => {
    toast.warn("Checkout Cancelled", { position: "top-center" });
    setTimeout(() => { navigate('/'); }, 1000);
  };

  // --- API SUBMISSION LOGIC ---
  const onSubmit = async (data) => {
    const token = localStorage.getItem('token'); 
    if (!token) {
      toast.error("Authentication required. Please login.");
      return;
    }

    setIsSubmitting(true);
    const orderData = {
      items: cartItems,
      shippingAddress: {
        address: data.address,
        city: data.city,
        pincode: data.pincode
      },
      paymentMethod: paymentMethod,
      totalAmount: totalPrice,
      paymentDetails: paymentMethod === 'online' ? { 
        card: data.card,
        expiry: data.exp,
        cvv: data.cvv 
      } : null
    };

    try {
      const response = await fetch('http://localhost:5000/api/user/payment/place', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Order Placed Successfully! 🎉", {
          position: "top-right",
          autoClose: 2000,
        });
        // Optionally clear local cart storage here if needed
        setTimeout(() => navigate('/'), 2500);
      } else {
        toast.error(result.message || "Failed to place order");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  };

  return (
    <>
    <ToastContainer/>
    <div className="min-h-screen bg-[#f8f9fa] py-8 px-4 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto">
        
        {/* TOP NAVIGATION & STEPPER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold transition-all w-fit cursor-pointer"
          >
            <FiArrowLeft /> {step === 1 ? 'Back to Cart' : `Back to Step ${step - 1}`}
          </button>

          <div className="flex items-center gap-2 bg-white p-2 rounded-full shadow-sm border border-gray-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step >= i ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {i}
                </div>
                {i < 3 && <div className={`w-8 h-1 mx-1 rounded ${step > i ? 'bg-blue-600' : 'bg-gray-100'}`} />}
              </div>
            ))}
            <span className="text-[10px] font-black uppercase px-3 text-gray-400 tracking-widest">
              {step === 1 ? 'Shipping' : step === 2 ? 'Review' : 'Payment'}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            
            {/* STEP 1: SHIPPING ADDRESS */}
            {step === 1 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                  <FiMapPin className="text-blue-600" /> Shipping Details
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">Full Address</label>
                    <textarea {...register("address", { required: "Address is required" })} rows="2" className={`w-full bg-gray-50 p-3 rounded-xl border-none focus:ring-2 focus:ring-blue-500 outline-none text-sm font-semibold ${errors.address ? 'ring-2 ring-red-400' : ''}`} placeholder="House No, Building, Street..." />
                  </div>
                  <input {...register("city", { required: true })} placeholder="City" className="bg-gray-50 p-3 rounded-xl border-none text-sm font-semibold" />
                  <input {...register("pincode", { required: true, pattern: /^[0-9]{6}$/ })} placeholder="Pincode" className="bg-gray-50 p-3 rounded-xl border-none text-sm font-semibold" />
                  <button onClick={handleSubmit(() => setStep(2))} className="col-span-2 bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 uppercase text-xs tracking-widest mt-2 flex items-center justify-center gap-2 cursor-pointer">
                    Continue to Review <FiChevronRight />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: ORDER SUMMARY */}
            {step === 2 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                  <FiBox className="text-blue-600" /> Order Review
                </h2>
                
                <div className="space-y-3 mb-6">
                  {cartItems.map((item) => (
                    <div key={item._id} className="relative flex gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100 group">
                      <button 
                        onClick={() => handleRemoveItem(item._id)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-all z-10 cursor-pointer"
                      >
                        <FiX size={14} strokeWidth={3} />
                      </button>

                      <img src={`http://localhost:5000/images/${item.productId.image}`} className="w-16 h-16 object-contain" alt="" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-gray-800 truncate pr-4">{item.productId.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{item.productId.category}</p>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs font-bold text-gray-500">Qty: {item.quantity}</span>
                          <span className="text-sm font-black text-blue-600">₹{(item.productId.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100 space-y-4 mb-6">
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Features & Policies</p>
                  <div className="flex items-center gap-3 text-xs font-semibold text-gray-700">
                    <div className="p-1.5 bg-white rounded-lg shadow-sm text-orange-500"><FiRotateCcw size={14}/></div>
                    <span>10 Days Replacement Policy</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-gray-700">
                    <div className="p-1.5 bg-white rounded-lg shadow-sm text-green-600"><FiTruck size={14}/></div>
                    <span>Delivery by <span className="text-green-700 font-black">{state.deliveryDate || "Sunday, 22 Mar 2026"}</span></span>
                  </div>
                </div>

                <button onClick={() => setStep(3)} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 uppercase text-xs tracking-widest cursor-pointer">
                  Proceed to Payment
                </button>
              </div>
            )}

            {/* STEP 3: PAYMENT & VALIDATION */}
            {step === 3 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                  <FiDollarSign className="text-blue-600" /> Select Payment
                </h2>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button type="button" onClick={() => setPaymentMethod('online')} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 cursor-pointer ${paymentMethod === 'online' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-50 text-gray-400'}`}>
                    <FiCreditCard size={20} />
                    <span className="text-[10px] font-black uppercase">Online Pay</span>
                  </button>
                  <button type="button" onClick={() => setPaymentMethod('cod')} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 cursor-pointer ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-50 text-gray-400'}`}>
                    <FiDollarSign size={20} />
                    <span className="text-[10px] font-black uppercase">Cash (COD)</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                  {paymentMethod === 'online' ? (
                    <div className="space-y-3 mb-6">
                      <div>
                        <input {...register("card", { required: true, pattern: /^[0-9]{16}$/ })} placeholder="16 Digit Card Number" className={`w-full bg-gray-50 p-3 rounded-xl border-none text-sm font-semibold ${errors.card ? 'ring-2 ring-red-400' : ''}`} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {/* MM/YY VALIDATION */}
                        <div>
                          <input 
                            {...register("exp", { 
                              required: true, 
                              pattern: {
                                value: /^(0[1-9]|1[0-2])\/([2-9][0-9])$/,
                                message: "Use MM/YY"
                              }
                            })} 
                            placeholder="MM/YY" 
                            className={`w-full bg-gray-50 p-3 rounded-xl border-none text-sm font-semibold text-center ${errors.exp ? 'ring-2 ring-red-400' : ''}`} 
                          />
                        </div>
                        {/* CVV VALIDATION */}
                        <div>
                          <input 
                            {...register("cvv", { 
                              required: true, 
                              pattern: {
                                value: /^[0-9]{3,4}$/,
                                message: "3-4 digits"
                              }
                            })} 
                            placeholder="CVV" 
                            type="password" 
                            className={`w-full bg-gray-50 p-3 rounded-xl border-none text-sm font-semibold text-center ${errors.cvv ? 'ring-2 ring-red-400' : ''}`} 
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 mb-6 text-xs text-orange-800 font-bold text-center">
                      Pay ₹{totalPrice.toLocaleString()} in cash upon delivery.
                    </div>
                  )}
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full bg-gray-900 text-white py-4 rounded-xl font-black hover:bg-black transition-all shadow-xl uppercase text-xs tracking-widest flex items-center cursor-pointer justify-center gap-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? "Processing..." : <><FiLock /> Complete Order: ₹{totalPrice.toLocaleString()}</>}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* SIDEBAR - PRICE DETAILS */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-6">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 pb-2 border-b">
                Price Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-semibold text-gray-600">
                  <span>Price ({cartItems.length} Items)</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                  <span>Delivery Charges</span>
                  <span className="uppercase text-[10px]">Free</span>
                </div>
                <div className="pt-4 border-t-2 border-dashed border-gray-100 flex justify-between items-center">
                  <span className="font-black text-gray-900">Amount Payable</span>
                  <span className="text-xl font-black text-blue-600">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 pt-2">
                <button onClick={() => setShowCancelModal(true)} className="w-full py-3 rounded-xl border text-white border-red-100 bg-red-500 text-[11px] font-black uppercase tracking-widest cursor-pointer hover:bg-red-600 transition-all flex items-center justify-center gap-2">
                  Cancel Order
                </button>

                {showCancelModal && (
                  <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl border border-slate-100">
                      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FiRotateCcw className="text-red-500 text-2xl" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 text-center mb-2">Cancel Order?</h3>
                      <div className="flex flex-row gap-3">
                        <button onClick={() => setShowCancelModal(false)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-black text-[10px] uppercase cursor-pointer tracking-widest hover:bg-slate-200 transition-all">Keep Buying</button>
                        <button onClick={confirmCancel} className="flex-1 bg-red-500 text-white py-4 rounded-2xl font-black text-[10px] uppercase cursor-pointer tracking-widest hover:bg-red-600 transition-all shadow-lg shadow-red-100">Yes, Cancel</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Checkout;