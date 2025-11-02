import React from 'react'
import ToggleItem from './ToggleItem'

function ToggleList({toggleListData, showToggleInfo}) {
  return (
    <div className='max-w-[1000px] m-auto mt-[20px]'>
        {toggleListData.map((toggleItemData, id)=>(
            <ToggleItem key={id} toggleSlNumber={id} toggleItemTitle={toggleItemData.question} toggleItemPera={toggleItemData.answer}/>
        ))}
    </div>
  )
}

export default ToggleList