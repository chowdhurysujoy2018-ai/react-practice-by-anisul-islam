import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavbarList() {
  return (
    <div className='flex justify-between px-[100px] py-[9px] bg-[#000] text-[#fff] items-center'>
        <h3 className='text-[30px] font-bold'><Link to="/">Logo</Link></h3>
        <nav className='flex gap-[35px]'>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/addblog">Add Blog</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </nav>
    </div>
  )
}

export default NavbarList