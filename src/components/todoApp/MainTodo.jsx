import React, {useState} from 'react'
import TodosList from './TodosList'
import NewTodo from './NewTodo';

function MainTodo() {
  const todosLists = []
  const [totoList, setTodoList] = useState(todosLists);

  const newTodoData =(event)=>{
    setTodoList([...totoList, event])
  }

  const onHandleDeleteTodo =(index)=>{
    const updateTodoList = totoList.filter((x, i)=>i !== index)
    setTodoList(updateTodoList);
  }

  
  return (
    <div className='max-w-[700px] m-auto mt-[20px]'>
        <NewTodo receiveChildData={newTodoData}/>
        <TodosList todosLists = {totoList} onDelete={onHandleDeleteTodo}/>
    </div>
  )
}

export default MainTodo