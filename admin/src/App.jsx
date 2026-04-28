import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './pages/Layout';
import Login from './pages/Login';
import AddProduct from './componets/AddProduct';
import ProductList from './componets/ProductList';
import RegisterdUsers from './componets/RegisterdUsers';
import CustomerMessages from './componets/CustomerMessages';
import Revenue from './componets/Revenue';
import Dashboard from './componets/Dashboard';
import EditProduct from './componets/EditProduct';
import DeleteProduct from './componets/DeleteProduct';
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'; // <--- ADD THIS LINE
import About from './pages/About';
import AdminProfile from './pages/AdminProfile';
import EditAdminProfile from './pages/EditAdminProfile';
import ManageSliders from './pages/carousal/ManageSliders';
import ManageAds from './pages/carousal/ManageAds';

const App = () => {
  return (
    <BrowserRouter>
     <ToastContainer 
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/product-list" element={<ProductList />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/register-users" element={<RegisterdUsers />} />
          <Route path="/customer-messages" element={<CustomerMessages />} />
          <Route path='/editProduct/:id' element={<EditProduct/>}/>
          <Route path='/deleteproduct/:id' element={<DeleteProduct/>}/>
          <Route path="/revenue" element={<Revenue />} />
          <Route path='/about' element={<About/>}/>
          <Route path='/profile' element={<AdminProfile/>}/>
          <Route path='/admin-edit-profile' element={<EditAdminProfile/>}/>
          <Route path='/manage-sliders' element={<ManageSliders/>}/>
          <Route path='/manage-banners' element={<ManageAds/>}/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
