import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Gallery from './Gallery'
import Blogs from './Blogs'
import Contact from './Contact'
import Error from './Error'
import Navbar from './Navbar'
import Blog from './Blog'
import User from './User'

function Routing() {
  return (
    <div>
        <BrowserRouter>
            <Navbar />  
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/gallery' element={<Gallery />} />
                <Route path='/blogs' element={<Blogs />} />
                <Route path='/blogs/:title' element={<Blog/>} />                
                <Route path='/user' element={<User/>} />                
                <Route path='/contact' element={<Contact />} />
                <Route path='*' element={<Error />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Routing