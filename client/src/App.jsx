import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Layout from './Pages/Layout'
import Contact from './Pages/Contact'
import Cart from './Pages/Cart'
import Categories from './Pages/Categories'
import Signup from './Pages/Signup'
import Discounts from './Pages/Discounts'
import SpecificCard from './Components/SpecificCard'
import Favourite from './Pages/Favourite'
import { ToastContainer } from 'react-toastify'
import Profile from './Pages/Profile'
import Orders from './Pages/Orders'
import EditProfile from './Pages/EditProfile'
import Checkout from './Pages/ProductDetail/Checkout'
import UserInquiries from './Pages/Inbox/UserInquiries'
import About from "../../admin/src/pages/About"

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route path='/' element={<Home />} />
            {/* <Route path='/about' element={<About />} /> */}
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/signup' element={<Signup/>} />
            <Route path='/cart' element={<Cart/>} />
            <Route path='/categories' element={<Categories/>} />
            <Route path='/discounts' element={<Discounts/>} />
            <Route path='/favourites' element={<Favourite/>}/>
            <Route path='/specificProduct/:id' element={<SpecificCard/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/orders' element={<Orders/>} />
            <Route path='/edit-profile' element={<EditProfile/>}/>
            <Route path='/checkout' element={<Checkout/>}/>
            <Route path='/my-inquiries' element={<UserInquiries/>}/>
          </Route>
        </Routes>
      </BrowserRouter>

      
    </>
  )
}

export default App
