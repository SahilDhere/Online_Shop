// import axios from 'axios'
// import React, { useState } from 'react'
// import { toast, Bounce, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useNavigate } from 'react-router-dom';

// const AddProduct = () => {

//   const [image, setImage] = useState(null)
//   const [name, setName] = useState('')
//   const [description, setDescription] = useState('')
//   const [price, setPrice] = useState('')
//   const [category, setCategory] = useState('')
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const token = localStorage.getItem("token")

//   const handleAddProduct = async (e) => {
//     try {
//       e.preventDefault();
//       if (loading) return;

//       setLoading(true);


//       const res = await axios.post(`http://localhost:5000/admin/addproduct`, {
//         image,
//         name,
//         description,
//         price,
//         category
//       }, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//           'Authorization': `Bearer ${token}`
//         }
//       }
//       )
//       console.log('Product Added')
//       toast.success(`🎉 Product Added successfully!`, {
//         position: 'top-right',
//         autoClose: 2000,
//         transition: Bounce,
//       });
//       setImage('')
//       setDescription('')
//       setName('')
//       setPrice('')
//       setCategory('')

//       setTimeout(() => {
//         navigate('/add-product');
//       }, 2000);

//     } catch (error) {
//       const errMsg = error.response?.data?.message || 'Something went wrong';
//       setError(errMsg);
//       toast.error(errMsg, {
//         position: 'top-right',
//         autoClose: 3000,
//         transition: Bounce,
//       });
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <>
//       <ToastContainer />
//       <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
//         <h2 className="text-2xl font-semibold mb-6 text-center">Add Product</h2>

//         <form className="space-y-5" onSubmit={handleAddProduct}>
//           <div>
//             <label className="block text-gray-700 mb-2">Product Image</label>
//             <input
//               type="file"
//               name="image"
//               className="block w-full text-sm text-gray-700 border border-gray-300 rounded-md p-2"
//               onChange={(e) => setImage(e.target.files[0])}
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-2">Name </label>
//             <input
//               type="text"
//               name="name"
//               className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//           </div>


//           <div>
//             <label className="block text-gray-700 mb-2">Description</label>
//             <textarea
//               name="description"
//               rows="4"
//               className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             ></textarea>
//           </div>


//           <div>
//             <label className="block text-gray-700 mb-2">Price</label>
//             <input
//               type="number"
//               name="price"
//               className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//             />
//           </div>


//           <div>
//             <label className="block text-gray-700 mb-2">Category</label>
//             <select
//               name="category"
//               className="block w-full border border-gray-300 rounded-md p-2 text-gray-700"
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//             >
//               <option value="">Select Category</option>
//               <option value="Fashion">Fashion</option>
//               <option value="Books">Books</option>
//               <option value="Bluetooth">Bluetooth</option>
//               <option value="Footwear">Footwear</option>
//               <option value="Watches">Watches</option>
//               <option value="Home">Home & Office</option>
//               <option value="Kitchen">Kitchen</option>
//               <option value="Gadgets">Gadgets</option>
//               <option value="Tools">Tools</option>
//               <option value="Mobile Phones">Mobile Phones</option>
//               <option value="Laptop & Computers">Laptops & Computers</option>
//               <option value="Men's Clothing">Men's Clothing</option>
//               <option value="Sunglasses">Sunglasses</option>
//               <option value="Furniture">Furniture</option>
//               <option value="Perfumes">Perfumes</option>

//             </select>
//           </div>


//           <div>
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
//             >
//               Add Product
//             </button>
//           </div>
//         </form>
//       </div>
//     </>
//   )
// }

// export default AddProduct


import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { toast, Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { FiUploadCloud, FiPackage, FiType, FiTag, FiDollarSign, FiAlignLeft } from 'react-icons/fi';

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!image || !name || !price || !category) {
      toast.warn("Please fill in all required fields");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);

    try {
      await axios.post(`http://localhost:5000/admin/addproduct`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });

      toast.success(`🎉 ${name} added successfully!`, {
        position: 'top-right',
        autoClose: 2000,
        transition: Bounce,
      });

      setImage(null);
      setName('');
      setDescription('');
      setPrice('');
      setCategory('');

      setTimeout(() => navigate('/product-list'), 2000);
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Something went wrong';
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // Reusable Input Style Class
  const inputStyle = "w-full bg-white border-2 border-slate-100 rounded-2xl py-4 px-6 text-slate-900 font-bold outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300";

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4">
      <ToastContainer />
      
      <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.04)] overflow-hidden border border-slate-100">
        <div className="flex flex-col lg:flex-row">
          
          {/* Left Side: Media Upload */}
          <div className="lg:w-2/5 bg-slate-50/50 p-10 flex flex-col items-center border-b lg:border-b-0 lg:border-r border-slate-100">
            <div className="w-full mb-8">
                <h3 className="text-slate-900 font-black text-xl tracking-tight">Product Image</h3>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Visual Identity</p>
            </div>
            
            <label className="w-full cursor-pointer group">
              <div className={`relative w-full aspect-square rounded-[2.5rem] border-4 border-dashed transition-all flex flex-col items-center justify-center overflow-hidden
                ${preview ? 'border-blue-500 bg-white shadow-2xl shadow-blue-100' : 'border-slate-200 bg-white group-hover:border-blue-400 group-hover:bg-blue-50/30'}`}>
                
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-500" />
                ) : (
                  <div className="flex flex-col items-center text-slate-300 group-hover:text-blue-500 transition-colors">
                    <div className="p-6 bg-slate-50 rounded-full mb-4 group-hover:bg-blue-100 transition-colors">
                        <FiUploadCloud size={48} className="transition-transform group-hover:-translate-y-2 duration-300" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-tighter">Click to Upload</span>
                  </div>
                )}
                <input type="file" className="hidden" onChange={(e) => setImage(e.target.files[0])} accept="image/*" />
              </div>
            </label>
            
            <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <div className="bg-white p-3 rounded-2xl border border-slate-100 text-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase">Format</p>
                    <p className="text-xs font-bold text-slate-700">PNG, JPG</p>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-100 text-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase">Ratio</p>
                    <p className="text-xs font-bold text-slate-700">1:1 Square</p>
                </div>
            </div>
          </div>

          {/* Right Side: Form Details */}
          <div className="lg:w-3/5 p-10 md:p-16">
            <div className="flex items-center gap-4 mb-10">
               <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
                  <FiPackage size={24} />
               </div>
               <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Main Details</h2>
                  <p className="text-slate-400 text-sm font-medium">Add all the necessary information for your new item.</p>
               </div>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-8">
              {/* Product Name */}
              <div className="group">
                <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                  <FiType /> Item Name
                </label>
                <input
                  type="text"
                  className={inputStyle}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="group">
                <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                  <FiAlignLeft /> Description
                </label>
                <textarea
                  rows="4"
                  className={`${inputStyle} resize-none`}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Price */}
                <div className="group">
                  <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                    <FiDollarSign /> Price (INR)
                  </label>
                  <input
                    type="number"
                    className={inputStyle}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                {/* Category */}
                <div className="group">
                  <label className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-2 group-focus-within:text-blue-600 transition-colors">
                    <FiTag /> Category
                  </label>
                  <div className="relative">
                    <select
                      className={`${inputStyle} appearance-none cursor-pointer`}
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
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
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <FiTag />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-6 rounded-3xl text-white font-black uppercase tracking-[0.2em] text-sm transition-all shadow-2xl 
                  ${loading ? 'bg-slate-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200 hover:shadow-blue-300 cursor-pointer -translate-y-1 active:translate-y-0'}`}
              >
                {loading ? 'Adding to Inventory...' : 'Publish Product'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;