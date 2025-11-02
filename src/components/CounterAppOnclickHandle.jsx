import React,{useState} from 'react'

function CounterAppOnclickHandle() {
  const [count, setCount] = useState(0);

  const decreaseEventhandler = (e) =>{
    setCount(count - 1)
  }

  const increaseEventHandler = (e) =>{
     setCount(count + 1)
  }

  return (

   <div className='flex justify-center gap-[20px] items-center mt-[15px]'>
      <button onClick={decreaseEventhandler} disabled={count == 0} className='bg-[green] text-[#fff] h-[40px] w-[40px] flex items-center justify-center rounded-1xl hover:cursor-pointer hover:bg-[#005800]'>-</button>
      <span className='text-[30px]'>Count: {count}</span>
      <button onClick={increaseEventHandler} disabled={count == 10} className='bg-[green] text-[#fff] h-[40px] w-[40px] flex items-center justify-center rounded-1xl hover:cursor-pointer hover:bg-[#005800]'>+</button>
   </div>
  )
}

export default CounterAppOnclickHandle