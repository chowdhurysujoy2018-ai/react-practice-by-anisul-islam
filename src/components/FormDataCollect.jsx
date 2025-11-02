import React, {useState} from 'react'

function FormDataCollect() {

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [userPassword, setUserPassword] = useState('');
    const [submitData, setsubmitData] = useState('');
 
    const fullNameChangeHandler =(e)=>{
        setFullName(e.target.value);
    }
    const emailChangeHandler =(e)=>{
        setEmail(e.target.value);
    }
    const passwordChangeHandler =(e)=>{
        setUserPassword(e.target.value);
    }
    const onChangeSubmitData =(e)=>{
      setsubmitData({
            userFullName : fullName,
            Email : email,
            Password : userPassword
        })
        
        e.preventDefault();
    }

  return (
    <div className='max-w-[1000px] m-auto border-1 border-[#d1d1d1] rounded-[5px] p-[30px] mt-[40px] flex gap-[0px]'>
        <form onSubmit={onChangeSubmitData} className='w-[60%] border-r-1 border-[#d1d1d1] mr-[20px] pr-[20px]'>
            <div className='flex flex-col my-[15px]'>
                <label className='font-[600]' htmlFor="fullname">Your Full Name</label>
                <input type="text" placeholder='fullname' id='fullname' name='fullname' value={fullName} onChange={fullNameChangeHandler} className='border-b-1 border-[#d1d1d1] h-[50px]'/>
            </div>  
            <div className='flex flex-col my-[15px]'>
                <label className='font-[600]' htmlFor="email">Your Email</label>
                <input type="email" placeholder='email' id='email' name='email' value={email} onChange={emailChangeHandler} className='border-b-1 border-[#d1d1d1] h-[50px]'/>
            </div>
            <div className='flex flex-col my-[15px]'>
                <label className='font-[600]' htmlFor="password">Your Password</label>
                <input type="password" placeholder='password' id='password' name='password' value={userPassword} onChange={passwordChangeHandler} className='border-b-1 border-[#d1d1d1] h-[50px]'/>
            </div>
            <button type="submit" className='bg-[#004700] text-[white] px-[25px] py-[10px] rounded-[4px] hover:bg-[#002e00] hover:cursor-pointer'>"Submit</button>
        </form>
        <div className='w-[40%] flex flex-col gap-[20px] bg-[#e0e0e0] p-[20px]'>
          <h4><strong>Use Full Name:</strong> {submitData.userFullName}</h4>
          <h5><strong>Use Email:</strong> {submitData.Email}</h5>
          <p><strong>Use Password:</strong> {submitData.Password}</p>
        </div>
    </div>
  )
}

export default FormDataCollect