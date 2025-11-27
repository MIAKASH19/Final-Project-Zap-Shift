import React from 'react'
import Home from '../Pages/Home/Home'
import Footer from '../Pages/Shared/Footer'
import { Outlet } from 'react-router'
import Navbar from '../Pages/Shared/Navbar'

const RootLayouts = () => {
  return (
    <div className='font-urban'>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}

export default RootLayouts