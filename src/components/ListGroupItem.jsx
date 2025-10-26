import React from 'react'

const ListGroupItem = ({todo,removeTodo,editTodo={editTodo}}) => {
  return (
     <li className='border border-gray-300 m-5 p-6 rounded-md '>
          <div className='flex items-cneter justify-between'>
            <span>
        <p className='text-gray-200 px-2'>id:{todo.id}</p>
        <h2>{todo.text}</h2>
        </span>
          <span >
          <button onClick={()=>editTodo(todo)}  className='bg-yellow-400 font-bold p-1  rounded-md'>Edit</button>
          <button onClick={()=>removeTodo(todo.id)}  className='bg-red-400 font-bold m-2 p-1 rounded-md '>delete</button>
        </span> 
        </div>   
      </li>
  )
}

export default ListGroupItem
