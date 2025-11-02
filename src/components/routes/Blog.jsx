import React from 'react'
import { useLocation, useParams } from 'react-router-dom'
import BlogsData from './BlogsData.json'


function Blog() {
  // const {title} = useParams();
  const location = useLocation();
  console.log(location)


//   console.log(title)

  // const [blogBodyData, setBlogBodyData] = useState("");

  // useEffect(()=>{
  //   const finaleBlogBodyData = BlogsData.filter((filterBlog)=> filterBlog.title === title);
  //   setBlogBodyData(finaleBlogBodyData[0].content);
  // }, [])

  

  
  return (
    <div className='p-[50px]'>
        <img src={location.state.image} alt="" />
        <h1 className='text-[35px] font-[700]'>{location.state.title} Page</h1>
        <p className='my-[15px]'>{location.state.content}</p>
    </div>
  )
}

export default Blog