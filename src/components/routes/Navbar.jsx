import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-[#000] text-[#fff] py-[15px]'>
        <div className='flex justify-between items-center px-[100px]'>
            <div>
                <h3 className='text-[30px] font-bold'>Logo</h3>
            </div>
            <nav className='flex gap-[30px] items-center text-[#fff]'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/gallery">Gallery</NavLink>
                <NavLink to="/blogs">Blogs</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>
        </div>
    </div>
  )
}

export default Navbar