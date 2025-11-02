import React from 'react'

function SingleCard(props) {
  const today = new Date();
  const todayHours = today.getHours();
  const todayMinutes = today.getMinutes();
  const {cardHeading, cardPera, cardThumb} = props;
  return (
    <div className='border-1 border-[black] rounded-2xl max-w-[calc(33%-5px)] w-full p-[25px]'>
        <img src={cardThumb} alt="" className='w-full rounded-2xl' />
        <h2 className='text-[30px] font-bold mt-[8px]'>{cardHeading}</h2>
        <p className='text-[18px] my-[10px]'>{cardPera}</p>
        <div className='gap-[10px] bg-[purple] inline-flex px-[15px] py-[5px] rounded-2xl text-[#fff]'>
            <span>{todayHours}</span>
            <span>:</span>
            <span>{todayMinutes}</span>
        </div>
    </div>
  )
}

export default SingleCard