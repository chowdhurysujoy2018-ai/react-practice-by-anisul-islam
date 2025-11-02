import React,{useState} from 'react'

function ToggleItem({toggleSlNumber, toggleItemTitle, toggleItemPera}) {
 const [isOpen, setIsOpen] = useState(false)
 
  return (
    <div className='border-1 border-[grey] my-[10px] p-[12px] flex gap-[20px] items-start hover:cursor-pointer group' onClick={()=> setIsOpen(!isOpen)}>
        <span className='text-[20px] font-bold'>{toggleSlNumber + 1}</span>
        <div className='max-w-[90%]'>
            <h3 className='text-[20px] font-bold'>{toggleItemTitle}</h3>
            {isOpen && <p className='text-[16px] mt-[5px] text-[#555555]'>{toggleItemPera}</p>}
        </div>
        <span className={`ml-auto inline-flex items-center justify-center rounded-full w-[35px] h-[35px] transition duration-300 cursor-pointer ${isOpen ? "bg-[#000] text-[#fff]" : "bg-[#c5c5c5] text-[#000]"}`}>
            {isOpen ? <i className="fas fa-minus"></i> : <i className="fas fa-plus"></i>}
        </span>
    </div>
  )
}

export default ToggleItem