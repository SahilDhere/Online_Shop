import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { 
  FiTrendingUp, FiUsers, FiDollarSign, FiMoreVertical, 
  FiFileText, FiDownload, FiSearch, FiCalendar, FiUser , FiPackage 
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

import { assets } from "../assets/assests";

const Revenue = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);

  const token = localStorage.getItem("token");
  console.log(token);

  useEffect(() => {
    const fetchOrdersData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/user/payment/admin/get-all-orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      } catch (err) {
        toast.error("Failed to fetch revenue data");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrdersData();
  }, [token]);

  // --- ANALYTICS CALCULATIONS ---
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, curr) => acc + curr.totalAmount, 0);
    const totalOrders = orders.length;
    
    // Grouping by User to get User-specific Revenue
    const userMap = {};
    orders.forEach(order => {
      const userId = order.user?._id || 'guest';
      if (!userMap[userId]) {
        userMap[userId] = {
          details: order.user,
          totalSpent: 0,
          orderCount: 0,
          lastOrder: order.orderedAt
        };
      }
      userMap[userId].totalSpent += order.totalAmount;
      userMap[userId].orderCount += 1;
    });

    return {
      totalRevenue,
      totalOrders,
      avgValue: totalRevenue / (totalOrders || 1),
      usersData: Object.values(userMap)
    };
  }, [orders]);

  // --- PDF GENERATOR ---
const downloadUserReport = async (userData) => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const userOrders = orders.filter(o => o.user?._id === userData.details?._id);

  // ─── Helper: load image as base64 ───────────────────────────────────────────
  const toBase64 = (url) =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext('2d').drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });

  // ─── HEADER BACKGROUND ──────────────────────────────────────────────────────
  doc.setFillColor(37, 99, 235); // indigo-600
  doc.roundedRect(0, 0, pageW, 52, 0, 0, 'F');

  // ─── LOGO (top-left) ────────────────────────────────────────────────────────
  // Replace with your actual logo URL or base64 string
  const logoUrl = `${assets.logo}`; // 👈 change to your logo
  const logoB64 = await toBase64(logoUrl);
  if (logoB64) {
    doc.addImage(logoB64, 'PNG', 10, 8, 36, 36);
  } else {
    // Fallback: text logo
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('🛒 OnlineShop', 10, 22);
  }

  // ─── STORE ADDRESS (top-right) ───────────────────────────────────────────────
  doc.setTextColor(219, 234, 254); // indigo-100
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('123 Tech Park, Electronics City, Phase 1', pageW - 12, 14, { align: 'right' });
  doc.text('Pune, MH 411001, India', pageW - 12, 20, { align: 'right' });
  doc.text('+91 98765 43210', pageW - 12, 26, { align: 'right' });
  doc.text('support@onlineshop.com', pageW - 12, 32, { align: 'right' });

  // ─── INVOICE TITLE ──────────────────────────────────────────────────────────
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('INVOICE', pageW / 2, 30, { align: 'center' });
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(199, 210, 254);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-GB')}`, pageW / 2, 38, { align: 'center' });

  // ─── CUSTOMER INFO CARD ──────────────────────────────────────────────────────
  let y = 62;
  doc.setFillColor(248, 250, 252); // slate-50
  doc.roundedRect(10, y, pageW - 20, 30, 4, 4, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(10, y, pageW - 20, 30, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(99, 102, 241); // indigo
  doc.text('BILL TO', 18, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(userData.details?.name || 'Customer', 18, y + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(userData.details?.email || '', 18, y + 23);

  // Right side summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(99, 102, 241);
  doc.text('TOTAL ORDERS', pageW - 18, y + 8, { align: 'right' });
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(String(userOrders.length), pageW - 18, y + 20, { align: 'right' });

  y += 38;

  // ─── ORDERS LOOP ─────────────────────────────────────────────────────────────
  for (let oi = 0; oi < userOrders.length; oi++) {
    const order = userOrders[oi];

    // Order header band
    doc.setFillColor(37, 99, 235);
    doc.roundedRect(10, y, pageW - 20, 10, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(`ORDER #${order._id.slice(-8).toUpperCase()}`, 16, y + 7);
    doc.text(
      `Date: ${new Date(order.orderedAt).toLocaleDateString('en-GB')}`,
      pageW / 2, y + 7, { align: 'center' }
    );
    doc.text(
      `${order.paymentDetails?.status?.toUpperCase() || 'N/A'}`,
      pageW - 16, y + 7, { align: 'right' }
    );
    y += 14;

    // ─── ITEMS TABLE ────────────────────────────────────────────────────────
    const tableBody = [];

    for (const item of order.items) {
      // Try to load product image
      const imgUrl = `http://localhost:5000/images/${item.image}`;
      const imgB64 = await toBase64(imgUrl);
      tableBody.push({
        imgB64,
        name: item.name,
        productId: item.productId?.slice(-6) || '------',
        qty: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity,
      });
    }

    // Draw table header
    const colX = { img: 12, name: 36, id: 105, qty: 130, price: 150, sub: 175 };
    const rowH = 20;

    doc.setFillColor(241, 245, 249);
    doc.rect(10, y, pageW - 20, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(71, 85, 105);
    doc.text('PRODUCT', colX.name, y + 5.5);
    doc.text('ID', colX.id, y + 5.5);
    doc.text('QTY', colX.qty, y + 5.5);
    doc.text('PRICE', colX.price, y + 5.5);
    doc.text('SUBTOTAL', colX.sub, y + 5.5);
    y += 9;

    // Draw rows
    for (let ri = 0; ri < tableBody.length; ri++) {
      const row = tableBody[ri];

      // Alternate row bg
      if (ri % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(10, y, pageW - 20, rowH, 'F');
      }

      // Product image
      if (row.imgB64) {
        doc.addImage(row.imgB64, 'JPEG', colX.img, y + 2, 16, 16);
      } else {
        doc.setFillColor(226, 232, 240);
        doc.roundedRect(colX.img, y + 2, 16, 16, 2, 2, 'F');
        doc.setFontSize(6);
        doc.setTextColor(148, 163, 184);
        doc.text('IMG', colX.img + 4, y + 11);
      }

      // Text columns
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      // Truncate long names
      const name = row.name.length > 32 ? row.name.slice(0, 30) + '…' : row.name;
      doc.text(name, colX.name, y + 9);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(`#${row.productId}`, colX.name, y + 15);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      doc.text(String(row.qty), colX.qty + 4, y + 11, { align: 'center' });
      doc.text(`Rs.${row.price.toLocaleString()}`, colX.price, y + 11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(37, 99, 235);
      doc.text(`Rs.${row.subtotal.toLocaleString()}`, colX.sub, y + 11);

      // Row separator
      doc.setDrawColor(226, 232, 240);
      doc.line(10, y + rowH, pageW - 10, y + rowH);

      y += rowH;
    }

    // ─── ORDER TOTALS ──────────────────────────────────────────────────────
    y += 3;

    // Payment method + shipping
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(10, y, 85, 22, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(99, 102, 241);
    doc.text('PAYMENT METHOD', 16, y + 7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(9);
    doc.text(order.paymentMethod?.toUpperCase() || 'N/A', 16, y + 14);
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    const pStatus = order.paymentDetails?.status || '';
    if (pStatus === 'Paid') {
      doc.setTextColor(22, 163, 74);   // green
    } else {
      doc.setTextColor(234, 88, 12);   // orange
    }
    doc.setFont('helvetica', 'bold');
    doc.text(`● ${pStatus}`, 16, y + 20);

    // Shipping address
    if (order.shippingAddress) {
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(100, y, 100, 22, 3, 3, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(99, 102, 241);
      doc.text('SHIP TO', 106, y + 7);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(51, 65, 85);
      const addr = `${order.shippingAddress.address}, ${order.shippingAddress.city} - ${order.shippingAddress.pincode}`;
      const addrLines = doc.splitTextToSize(addr, 88);
      doc.text(addrLines, 106, y + 13);
    }

    y += 28;

    // Order total pill
    doc.setFillColor(37, 99, 235);
    doc.roundedRect(pageW - 70, y - 3, 60, 12, 6, 6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text(`ORDER TOTAL: Rs.${order.totalAmount.toLocaleString()}`, pageW - 40, y + 5, { align: 'center' });

    y += 16;

    // Divider between orders
    if (oi < userOrders.length - 1) {
      doc.setDrawColor(199, 210, 254);
      doc.setLineWidth(0.5);
      doc.line(10, y, pageW - 10, y);
      y += 8;
    }

    // Page break if needed
    if (y > pageH - 40 && oi < userOrders.length - 1) {
      doc.addPage();
      y = 20;
    }
  }

  // ─── GRAND TOTAL SECTION ─────────────────────────────────────────────────────
  y += 6;
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(10, y, pageW - 20, 18, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text('GRAND TOTAL (ALL ORDERS)', 20, y + 11);
  doc.setFontSize(14);
  doc.setTextColor(165, 180, 252); // indigo-300
  doc.text(
    `Rs.${userData.totalSpent.toLocaleString()}`,
    pageW - 18, y + 11, { align: 'right' }
  );
  y += 26;

  // ─── FOOTER ──────────────────────────────────────────────────────────────────
  doc.setFillColor(37, 99, 235);
  doc.rect(0, pageH - 18, pageW, 18, 'F');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(199, 210, 254);
  doc.text('123 Tech Park, Electronics City, Phase 1, Pune, MH 411001, India', pageW / 2, pageH - 10, { align: 'center' });
  doc.text('+91 98765 43210  |  support@onlineshop.com', pageW / 2, pageH - 5, { align: 'center' });

  doc.save(`Invoice_${userData.details?.name || 'Customer'}_${Date.now()}.pdf`);
  setActiveMenu(null);
};

  if (loading) return <div className="p-20 text-center font-black text-indigo-600 animate-bounce">LOADING REVENUE...</div>;

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Global Revenue */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Revenue Dashboard</h1>
            <p className="text-slate-500 font-bold mt-1">Real-time sales & customer analytics</p>
          </div>

          <div className="bg-indigo-600 px-8 py-6 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Total Net Revenue</p>
              <p className="text-4xl font-black italic">₹{stats.totalRevenue.toLocaleString()}</p>
            </div>
            <FiTrendingUp className="absolute -right-4 -bottom-4 text-white/10 text-9xl group-hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Small Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatBox icon={<FiPackage/>} label="Total Orders" value={stats.totalOrders} color="blue" />
          <StatBox icon={<FiUsers/>} label="Unique Customers" value={stats.usersData.length} color="purple" />
          <StatBox icon={<FiDollarSign/>} label="Avg Order Value" value={`₹${stats.avgValue.toFixed(0)}`} color="emerald" />
        </div>

        {/* User Breakdown Table */}
        <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="text-xl font-black text-slate-800">Customer Performance</h3>
            <div className="relative w-full md:w-80">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by customer name..." 
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 ring-indigo-100 outline-none transition-all"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">
                <tr>
                  <th className="p-6">Customer Profile</th>
                  <th className="p-6 text-center">Orders</th>
                  <th className="p-6">Total Revenue Contribution</th>
                  <th className="p-6">Last Purchase</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stats.usersData
                  .filter(u => u.details?.name?.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((user, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                          {user.details?.name ? user.details.name[0] : <FiUser/>}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{user.details?.name || 'Unknown'}</p>
                          <p className="text-xs text-slate-400">{user.details?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-black text-slate-600">{user.orderCount}</span>
                    </td>
                    <td className="p-6">
                      <p className="font-black text-slate-900 text-lg">₹{user.totalSpent.toLocaleString()}</p>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                        <FiCalendar className="text-indigo-400"/>
                        {new Date(user.lastOrder).toLocaleDateString('en-GB')}
                      </div>
                    </td>
                    <td className="p-6 text-right relative">
                      <button 
                        onClick={() => setActiveMenu(activeMenu === idx ? null : idx)}
                        className="p-2 hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 transition-all"
                      >
                        <FiMoreVertical />
                      </button>

                      {activeMenu === idx && (
                        <div className="absolute right-0 bottom-full mb-2 w-52 bg-white shadow-2xl rounded-2xl border border-slate-100 z-[9999] p-2">
                          <button 
                            onClick={() => downloadUserReport(user)}
                            className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:bg-indigo-600 hover:text-white rounded-xl transition-all"
                          >
                            <FiDownload /> Download PDF Invoice
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ icon, label, value, color }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:border-indigo-200 transition-all">
    <div className={`p-4 rounded-2xl bg-${color}-50 text-${color}-600 group-hover:scale-110 transition-transform`}>{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

export default Revenue;