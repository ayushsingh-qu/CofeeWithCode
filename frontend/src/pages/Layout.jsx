import React from 'react'
import { Outlet } from 'react-router'
import NavList from '../components/NavList'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
  return (
    <div>
     <div>
      <Header/>
     </div>

     <div className=' w-full md:w-[90%] mx-auto pt-15 md:pt-25 min-h-screen'>
      <Outlet/>
    </div> 

     <div>
      <Footer/>
     </div>

    </div>
  )
}

export default Layout
