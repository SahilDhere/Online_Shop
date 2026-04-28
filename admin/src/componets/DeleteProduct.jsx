import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { toast, Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FiTrash2, FiAlertTriangle, FiArrowLeft, FiTag, FiDollarSign } from 'react-icons/fi';

const DeleteProduct = () => {
    const { id } = useParams();
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/admin/editproduct/${id}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setProduct(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching product:", error);
                toast.error("Could not find product details.");
                setLoading(false);
            }
        };
        fetchData();
    }, [id, token]);

    const handleDelete = async () => {
        try {
            const res = await axios.delete(`http://localhost:5000/admin/deleteproduct/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            console.log(res);

            toast.success(`🎉 Product deleted successfully!`, {
                position: 'top-right',
                autoClose: 2000,
                transition: Bounce,
            });

            setTimeout(() => {
                navigate('/product-list');
            }, 2000);

        } catch (error) {
            const errMess = error.response?.data?.message || 'Error deleting product';
            toast.error(errMess);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    if (!product) return <div className="text-center mt-10">Product not found.</div>;

    return (
        <div className="min-h-screen bg-slate-50/50 p-4 md:p-8">
            <ToastContainer />
            
            {/* Header Area */}
            <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between">
                <Link to="/product-list" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-semibold">
                    <FiArrowLeft /> Back to Inventory
                </Link>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left Side: Visual Confirmation Card */}
                <div className="md:col-span-1 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="aspect-square bg-slate-50 flex items-center justify-center p-4">
                        <img
                            src={`http://localhost:5000/images/${product.image}`}
                            alt={product.name}
                            className="w-full h-full object-contain mix-blend-multiply"
                        />
                    </div>
                    <div className="p-5">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full leading-none">
                            {product.category}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mt-3">{product.name}</h3>
                        <p className="text-blue-600 font-black text-xl mt-1">₹{product.price.toLocaleString()}</p>
                    </div>
                </div>

                {/* Right Side: Danger Zone & Details */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                        <div className="flex items-start gap-4 p-4 bg-red-50 rounded-2xl border border-red-100 mb-8">
                            <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                                <FiAlertTriangle size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-red-900">Are you absolutely sure?</h4>
                                <p className="text-sm text-red-700/80 mt-1">
                                    This action cannot be undone. This will permanently delete the <strong>{product.name}</strong> from your database and remove its image from the server.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6 mb-8">
                            <div className="flex border-b border-slate-50 pb-4">
                                <span className="w-32 text-slate-400 font-bold text-xs uppercase tracking-wider">Description</span>
                                <span className="flex-1 text-slate-600 text-sm leading-relaxed">{product.description}</span>
                            </div>
                            <div className="flex border-b border-slate-50 pb-4">
                                <span className="w-32 text-slate-400 font-bold text-xs uppercase tracking-wider">Product ID</span>
                                <span className="flex-1 text-slate-500 font-mono text-xs">{id}</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={handleDelete}
                                className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg cursor-pointer shadow-red-200"
                            >
                                <FiTrash2 /> Confirm Delete
                            </button>
                            <button
                                onClick={() => navigate('/product-list')}
                                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-4 px-6 cursor-pointer rounded-2xl transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteProduct;