import React,{useState} from 'react'

function NewTodo(props) {
 const [newTodoInfo, setNewTodoInfo] = useState('')

  const onchangeSubmitTodoData =(e)=>{
    setNewTodoInfo(e.target.value)
  }

  const onsubmitFormData =(e)=>{
    e.preventDefault();
    setNewTodoInfo('');
    props.receiveChildData(newTodoInfo);
  }
 

  return (
    <form onSubmit={onsubmitFormData} className='border-1 border-[#afafaf] flex justify-between gap-[5px] p-[6px] rounded-[5px]'>
        <input type="text" name="todotext" id="todotext" placeholder='Type your todo text' onChange={onchangeSubmitTodoData} value={newTodoInfo} className='w-[calc(100%-100px)] pl-[15px]'/>
        <button type="submit" className='flex-1 bg-[purple] p-[10px] text-[#fff] rounded-[6px] hover:bg-[#4e004e] hover:cursor-pointer'>Add Todo</button>
    </form>
  )
}

export default NewTodo