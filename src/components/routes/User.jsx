import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

function User() {
  const [searchParam, setSearchParam] = useSearchParams();

  const [userId, setUserId] = useState();
  const [userAge, setUserAge] = useState();
  const [userName, setUserName] = useState();

  const submitFormData=(e)=>{
    e.pereventDefault();
    setSearchParam({id: userId, age: userAge, name: userName})
  }

  return (
    <div className='p-[50px]'>
        <form onSubmit={submitFormData} className='bg-[#b4b4b4] p-[40px] rounded-[5px] max-w-[700px]'>
            <input type="text" placeholder='User Id' name="id" onChange={((e)=> setUserId(e.target.value))} className='bg-[#fff] p-[15px] w-[100%] my-[10px]'/>
            <input type="text" placeholder='User Age' name="age" onChange={((e)=> setUserAge(e.target.value))} className='bg-[#fff] p-[15px] w-[100%] my-[10px]'/>
            <input type="text" placeholder='User Name' name="name" onChange={((e)=> setUserName(e.target.value))} className='bg-[#fff] p-[15px] w-[100%] my-[10px]'/>

            <button type="submit" className='bg-[green] text-[#fff] px-[20px] py-[9px] mt-[10px]'>Search User</button>
        </form>
        <h1 className='text-[35px]'>User</h1>
        <h2>{searchParam.get("id")}</h2>
        <h2>{searchParam.get("age")}</h2>
        <h2>{searchParam.get("name")}</h2>
    </div>
  )
}

export default User