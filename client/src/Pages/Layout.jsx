import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

function Layout() {
  return (
    <>
      <Navbar/>
      <div className="pt-19">
      <Outlet/>
      <Footer/>
      </div>
    </>
  )
}

export default Layout
