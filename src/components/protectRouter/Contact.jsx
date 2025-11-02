import React from 'react'

function Contact() {
 
  const onChangeFormData =(e)=>{
    e.preventDefault();
  }

  return (
    <div className='px-[100px] py-[80px]'>
        <h1 onSubmit={onChangeFormData} className='text-[40px] font-[700] text-center mb-[20px]'>Contact Page</h1>
        <form className='bg-[#000] text-[#fff] p-[50px] flex flex-wrap gap-[15px] justify-between'>
            <input type="text" placeholder='First Name' className='transparents text-[#fff] border-1 border-[#fff] h-[50px] w-[calc(50%-10px)] px-[15px]'/>
            <input type="text" placeholder='Last Name' className='transparents text-[#fff] border-1 border-[#fff] h-[50px] w-[calc(50%-10px)] px-[15px]'/>
            <input type="email" placeholder='User Email' className='transparents text-[#fff] border-1 border-[#fff] h-[50px] w-[calc(50%-10px)] px-[15px]'/>
            <input type="password" placeholder='User Password' className='transparents text-[#fff] border-1 border-[#fff] h-[50px] w-[calc(50%-10px)] px-[15px]'/>
            <input type="text" placeholder='Mobile Number' className='w-full transparents text-[#fff] border-1 border-[#fff] h-[50px] px-[15px]'/>
            <textarea name="Message" placeholder='Message' className='w-full transparents text-[#fff] border-1 border-[#fff] h-[150px] px-[15px] pt-[15px]'></textarea>
            <div className='text-center w-[100%]'>
                <button type="submit" className='bg-[#005a00] text-[#fff] px-[25px] py-[8px] mt-[10px] uppercase'>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default Contact