import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import NavbarList from './NavbarList'
import AddBlog from './AddBlog'
import ProtectNavbar from './ProtectNavbar'

function Layout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
       <BrowserRouter>
        <NavbarList />
        {isLoggedIn ? <button onClick={(()=> setIsLoggedIn(!isLoggedIn))} className='bg-[red] text-[#fff] px-[20px] py-[8px] mt-[20px] ml-[20px] hover:cursor-pointer w-[120px]'>Log Out</button> : <button onClick={(()=> setIsLoggedIn(!isLoggedIn))} className='bg-[#014701] text-[#fff] px-[20px] py-[8px] mt-[20px] ml-[20px] hover:cursor-pointer w-[120px]'>Log In</button>}
          <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/about" element={<About />}></Route>
              <Route path="/addblog" element={<ProtectNavbar isLoggedIn={isLoggedIn}>
                <AddBlog />
              </ProtectNavbar>}></Route>
              <Route path="/contact" element={<Contact />}></Route>
          </Routes>
       </BrowserRouter>
    </div>
  )
}

export default Layout