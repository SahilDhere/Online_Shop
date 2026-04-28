import React, { useState, useEffect } from 'react';
import { 
  FiPackage, FiCheckCircle, FiClock, FiChevronRight, 
  FiMapPin, FiArrowLeft, FiCreditCard, FiHash, FiTruck 
} from 'react-icons/fi';
import { toast } from 'react-toastify';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/user/payment/get-orders', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) setOrders(data.orders);
    } catch (error) {
      toast.error("Failed to fetch orders");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (orderId) => {
    setDetailLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/user/payment/get-orders/${orderId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) setSelectedOrder(data.order);
    } catch (error) {
      toast.error("Error fetching details");
      console.log(error);
    } finally {
      setDetailLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-600"></div>
    </div>
  );

  // --- DETAIL VIEW ---
  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-gray-50/50 py-6 md:py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => setSelectedOrder(null)}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-6 transition-colors group"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to My Orders
          </button>

          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
            <div className="bg-slate-900 p-6 md:p-10 text-white flex justify-between items-center">
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Order Summary</p>
                <h2 className="text-xl md:text-2xl font-black">#{selectedOrder._id.slice(-8).toUpperCase()}</h2>
              </div>
              <span className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/10 uppercase tracking-widest">
                {selectedOrder.orderStatus}
              </span>
            </div>

            <div className="p-6 md:p-10">
              <div className="space-y-8 mb-10">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row gap-6 items-start md:items-center py-4 border-b border-slate-50 last:border-0">
                    <img 
                      src={`http://localhost:5000/images/${item.image}`} 
                      className="w-32 h-32 md:w-40 md:h-40 object-contain bg-slate-50 rounded-3xl p-4 border border-slate-100" 
                      alt={item.name}
                    />
                    <div className="flex-1">
                      <h3 className="font-black text-xl text-slate-800 mb-1">{item.name}</h3>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-tight mb-2 italic">Product ID: {item.productId.slice(-6)}</p>
                      <div className="flex items-center gap-4">
                        <span className="text-blue-600 font-black text-2xl">₹{item.price.toLocaleString()}</span>
                        <span className="text-slate-400 font-bold text-sm bg-slate-100 px-3 py-1 rounded-lg">Qty: {item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-slate-50 rounded-[2rem]">
                <div>
                  <h4 className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4"><FiMapPin className="text-blue-600"/> Shipping</h4>
                  <p className="text-sm font-bold text-slate-700 leading-relaxed">
                    {selectedOrder.shippingAddress.address}<br />
                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.pincode}
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4"><FiCreditCard className="text-blue-600"/> Payment</h4>
                  <p className="text-sm font-bold text-slate-700 uppercase">{selectedOrder.paymentMethod}</p>
                  <p className={`text-xs font-black mt-1 ${selectedOrder.paymentDetails.status === 'Paid' ? 'text-green-600' : 'text-orange-600'}`}>
                    ● {selectedOrder.paymentDetails.status}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- LIST VIEW ---
  return (
    <div className="min-h-screen bg-slate-50/30 py-10 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
            <FiPackage className="text-white text-xl" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Purchase History</h1>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-slate-100">
            <p className="text-slate-400 font-bold">No orders found in your account.</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500">
                <div className="p-6 md:p-10">
                  <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
                    <div className="flex items-center gap-4">
                       <div className="bg-slate-50 p-3 rounded-2xl">
                          <FiHash className="text-blue-600" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order ID</p>
                          <p className="font-bold text-slate-700">#{order._id.slice(-8).toUpperCase()}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</p>
                       <p className="font-bold text-slate-700">
                        {order.orderedAt ? new Date(order.orderedAt).toLocaleDateString('en-GB') : "N/A"}
                       </p>
                    </div>
                  </div>

                  {/* LARGE IMAGE SECTION */}
                  <div className="flex flex-wrap gap-4 mb-8">
                    {order.items.map((item, i) => (
                      <div key={i} className="relative group">
                        <img 
                          className="h-24 w-24 md:h-32 md:w-32 rounded-[1.5rem] object-contain bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform"
                          src={`http://localhost:5000/images/${item.image}`}
                          alt=""
                        />
                        <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-[10px] font-black h-6 w-6 flex items-center justify-center rounded-full border-2 border-white">
                          {item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 pt-8 border-t border-slate-50">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Amount</p>
                      <p className="text-3xl font-black text-slate-900">₹{order.totalAmount.toLocaleString()}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      {/* SMALLER, SLEEKER BUTTON */}
                      <button 
                        onClick={() => handleViewDetails(order._id)}
                        className="bg-slate-100 text-slate-900 px-6 py-3 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 group shadow-sm"
                      >
                        View Details <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                      
                      <div className={`hidden sm:flex items-center gap-2 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-100 ${
                        order.paymentDetails.status === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
                      }`}>
                        <FiTruck /> {order.orderStatus}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;