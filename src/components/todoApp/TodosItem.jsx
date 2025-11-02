import React from 'react'

function TodosItem({todoItem, slNumber, onDelete}) {
  return (
    <li className='bg-[#ffffff3d] p-[15px] text-[white] rounded-[5px] my-[10px] flex gap-[20px]'>
        <i>{slNumber + 1}</i>
        {todoItem}
        <span className='ml-auto text-red-600 hover:cursor-pointer hover:text-[#b10000]' onClick={()=> onDelete(slNumber)}><i className="fas fa-trash"></i></span>
    </li>
  )
}

export default TodosItem