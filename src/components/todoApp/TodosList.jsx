import React from 'react'
import TodosItem from './TodosItem'
import NoTodoMessage from './NoTodoMessage'

function TodosList({todosLists, onDelete}) {

  return (
    <>
        {todosLists.length === 0 ? <NoTodoMessage /> : 
            <ul className='mt-[20px] p-[20px] bg-[black] rounded-[4px] max-h-[80vh] overflow-y-auto'>
                {todosLists.map((TodoInfo, index)=>(
                    <TodosItem key={index} slNumber={index} todoItem={TodoInfo} onDelete={onDelete} />
                ))}
            </ul>
        }
    </>
  )
}

export default TodosList