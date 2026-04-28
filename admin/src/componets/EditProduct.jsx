
// import axios from 'axios';
// import React, { useState, useEffect } from 'react';
// import { toast, Bounce, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useNavigate, useParams } from 'react-router-dom';

// const EditProduct = () => {
//     const { id } = useParams();
//     const token = localStorage.getItem("token")
//     const navigate = useNavigate()
//     const [editProduct, setEditProduct] = useState({
//         name: '',
//         description: '',
//         price: '',
//         category: '',
//         image: ''
//     });

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const res = await axios.get(`http://localhost:5000/admin/editproduct/${id}`, {
//                     headers: {
//                         'Authorization': `Bearer ${token}`
//                     }
//                 });
//                 const response = res.data;

//                 setEditProduct({
//                     image: response.image,
//                     name: response.name,
//                     description: response.description,
//                     price: response.price,
//                     category: response.category
//                 });
//             } catch (error) {
//                 console.error("Error fetching product:", error);
//             }
//         };
//         fetchData();
//     }, [id, token]);

//     const handleChange = (e) => {
//         let val = (e.target.name === "image") ? e.target.files[0] : e.target.value;
//         setEditProduct(prev => ({ ...prev, [e.target.name]: val }));
//     };

//     const handleSubmit = async (e) => {
//         try {
//             e.preventDefault();

//             const res = await axios.put(`http://localhost:5000/admin/editProduct/${id}`, editProduct, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Content-Type': 'multipart/form-data',
//                 }
//             })
//             console.log(res.data)
//             console.log('Product Updated')
//             toast.success(`🎉 Product Updated successfully!`, {
//                 position: 'top-right',
//                 autoClose: 2000,
//                 transition: Bounce,
//             });

//             setTimeout(() => {
//                 navigate('/product-list')
//             }, 2000)

//         } catch (error) {
//             const errMess = error.response?.data?.message;
//             console.log(errMess)
//             toast.error(errMess, {
//                 position: 'top-right',
//                 autoClose: 3000,
//                 transition: Bounce,
//             });
//         }
//     }

//     return (
//         <>
//             <ToastContainer />
//             <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
//                 <h2 className="text-2xl font-semibold mb-6 text-center">Edit Product</h2>

//                 <form className="space-y-5" onSubmit={handleSubmit}>
//                     <div>

//                         {editProduct.image && typeof editProduct.image === 'string' && (
//                             <div className="mt-2">
//                                 <img
//                                     src={`http://localhost:5000/images/${editProduct.image}`}
//                                     alt="Product"
//                                     className="w-32 h-42 object-cover mx-auto"
//                                 />
//                             </div>
//                         )}
//                         <label className="block text-gray-700 mb-2">Upload New Image</label>
//                         <input
//                             type="file"
//                             name="image"
//                             className="block w-full text-sm text-gray-700 border border-gray-300 rounded-md p-2"
//                             onChange={handleChange}
//                         />
//                     </div>

//                     <div>
//                         <label className="block text-gray-700 mb-2">Name</label>
//                         <input
//                             type="text"
//                             name="name"
//                             className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//                             value={editProduct.name}
//                             onChange={handleChange}
//                         />
//                     </div>

//                     <div>
//                         <label className="block text-gray-700 mb-2">Description</label>
//                         <textarea
//                             name="description"
//                             rows="4"
//                             className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//                             value={editProduct.description}
//                             onChange={handleChange}
//                         ></textarea>
//                     </div>

//                     <div>
//                         <label className="block text-gray-700 mb-2">Price</label>
//                         <input
//                             type="number"
//                             name="price"
//                             className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//                             value={editProduct.price}
//                             onChange={handleChange}
//                         />
//                     </div>

//                     <div>
//                         <label className="block text-gray-700 mb-2">Category</label>
//                         <select
//                             name="category"
//                             className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//                             value={editProduct.category}
//                             onChange={handleChange}
//                         >
//                             <option value="">Select Category</option>
//                             <option value="Fashion">Fashion</option>
//                             <option value="Books">Books</option>
//                             <option value="Bluetooth">Bluetooth</option>
//                             <option value="Footwear">Footwear</option>
//                             <option value="Watches">Watches</option>
//                             <option value="Home">Home & Office</option>
//                             <option value="Kitchen">Kitchen</option>
//                             <option value="Gadgets">Gadgets</option>
//                             <option value="Tools">Tools</option>
//                             <option value="Mobile phones">Mobile Phones</option>
//                             <option value="Laptop & Computers">Laptops & Computers</option>
//                             <option value="Men's Clothing">Men's Clothing</option>
//                             <option value="Sunglasses">Sunglasses</option>
//                             <option value="Furniture">Furniture</option>
//                             <option value="Perfumes">Perfumes</option>
//                         </select>
//                     </div>

//                     <div>
//                         <button
//                             type="submit"
//                             className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
//                         >
//                             Save Product
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </>
//     );
// };

// export default EditProduct;


import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { toast, Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, useParams } from 'react-router-dom';
import { FiUploadCloud, FiPackage, FiType, FiTag, FiDollarSign, FiAlignLeft, FiEdit3 } from 'react-icons/fi';

const EditProduct = () => {
    const { id } = useParams();
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    
    const [editProduct, setEditProduct] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        image: ''
    });
    const [preview, setPreview] = useState(null); // Local preview for new uploads

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/admin/editproduct/${id}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setEditProduct(res.data);
            } catch (error) {
                console.error("Error fetching product:", error);
                toast.error("Failed to load product data");
            }
        };
        fetchData();
    }, [id, token]);

    const handleChange = (e) => {
        if (e.target.name === "image") {
            const file = e.target.files[0];
            setEditProduct(prev => ({ ...prev, image: file }));
            setPreview(URL.createObjectURL(file)); // Create a local blob URL for preview
        } else {
            setEditProduct(prev => ({ ...prev, [e.target.name]: e.target.value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Using FormData because of file upload
            const formData = new FormData();
            formData.append("name", editProduct.name);
            formData.append("description", editProduct.description);
            formData.append("price", editProduct.price);
            formData.append("category", editProduct.category);
            formData.append("image", editProduct.image);

            await axios.put(`http://localhost:5000/admin/editProduct/${id}`, formData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                }
            });

            toast.success(`🎉 Changes saved successfully!`, {
                position: 'top-right',
                autoClose: 2000,
                transition: Bounce,
            });

            setTimeout(() => navigate('/product-list'), 2000);
        } catch (error) {
            const errMess = error.response?.data?.message || "Update failed";
            toast.error(errMess);
        }
    };

    const inputStyle = "w-full bg-white border-2 border-slate-100 rounded-2xl py-4 px-6 text-slate-900 font-bold outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300";

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-12 px-4">
            <ToastContainer />
            
            <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.04)] overflow-hidden border border-slate-100">
                <div className="flex flex-col lg:flex-row">
                    
                    {/* Left: Image Management */}
                    <div className="lg:w-2/5 bg-slate-50/50 p-10 flex flex-col items-center border-b lg:border-b-0 lg:border-r border-slate-100">
                        <div className="w-full mb-8">
                            <h3 className="text-slate-900 font-black text-xl tracking-tight">Update Media</h3>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Current Visual</p>
                        </div>
                        
                        <label className="w-full cursor-pointer group">
                            <div className="relative w-full aspect-square rounded-[2.5rem] border-4 border-dashed border-slate-200 bg-white overflow-hidden transition-all group-hover:border-blue-400">
                                <img 
                                    src={preview || `http://localhost:5000/images/${editProduct.image}`} 
                                    alt="Product" 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
                                    <FiUploadCloud size={40} className="mb-2" />
                                    <span className="text-xs font-black uppercase tracking-widest">Change Image</span>
                                </div>
                                <input type="file" name="image" className="hidden" onChange={handleChange} accept="image/*" />
                            </div>
                        </label>
                        <p className="mt-6 text-[10px] text-slate-400 font-black uppercase tracking-tighter text-center">
                            Click image to upload a replacement
                        </p>
                    </div>

                    {/* Right: Edit Fields */}
                    <div className="lg:w-3/5 p-10 md:p-16">
                        <div className="flex items-center gap-4 mb-10">
                           <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
                              <FiEdit3 size={24} />
                           </div>
                           <div>
                              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Edit Information</h2>
                              <p className="text-slate-400 text-sm font-medium">Modify your product details below.</p>
                           </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="group">
                                <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                                    <FiType /> Product Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    className={inputStyle}
                                    value={editProduct.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="group">
                                <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                                    <FiAlignLeft /> Description
                                </label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    className={`${inputStyle} resize-none`}
                                    value={editProduct.description}
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="group">
                                    <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                                        <FiDollarSign /> Price (INR)
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        className={inputStyle}
                                        value={editProduct.price}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                                        <FiTag /> Category
                                    </label>
                                    <select
                                        name="category"
                                        className={`${inputStyle} appearance-none cursor-pointer`}
                                        value={editProduct.category}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="" disabled>Choose Category</option>
                                        <option value="Fashion">Fashion</option>
                                        <option value="Books">Books</option>
                                        <option value="Bluetooth">Bluetooth</option>
                                        <option value="Footwear">Footwear</option>
                                        <option value="Watches">Watches</option>
                                        <option value="Home">Home & Office</option>
                                        <option value="Kitchen">Kitchen</option>
                                        <option value="Gadgets">Gadgets</option>
                                        <option value="Tools">Tools</option>
                                        <option value="Mobile Phones">Mobile Phones</option>
                                        <option value="Laptop & Computers">Laptops & Computers</option>
                                        <option value="Men's Clothing">Men's Clothing</option>
                                        <option value="Sunglasses">Sunglasses</option>
                                        <option value="Furniture">Furniture</option>
                                        <option value="Perfumes">Perfumes</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-6 rounded-3xl bg-slate-900 text-white font-black uppercase tracking-[0.2em] text-sm transition-all shadow-2xl hover:bg-blue-600 hover:shadow-blue-200 -translate-y-1 active:translate-y-0 cursor-pointer"
                            >
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditProduct;