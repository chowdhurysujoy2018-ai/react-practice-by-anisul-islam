import React from 'react'
import BlogsData from './BlogsData.json'
import { Link } from 'react-router-dom'

function Blogs() {
  return (
    <div className='px-[100px] py-[80px]'>
        <h1 className='mb-[20px] font-[700] text-[35px]'>Blogs</h1>
        <div className='flex flex-wrap gap-[20px] justify-between'>
            {BlogsData.map((blogData)=>{
              const {id, title, content, image} = blogData;
              return <div key={id} className='max-w-[calc(33%-20px)] w-[100%] border-1 border-[#a0a0a0] rounded-[5px]'>
                  <img src={image} alt={title} />
                  <div className='p-[20px] flex flex-col gap-[15px]'>
                    <h3 className='text-[30px] font-[700] leading-[35px]'>{title}</h3>
                    <p className='text-[17px] text-[]'>{content.slice(0, 120)}...</p>
                    <Link to={title} className='text-[#3030ec]' state={{id, title, content, image}}>Learn More</Link>
                  </div>
                </div>
            })}
        </div>
    </div>
  )
}

export default Blogs