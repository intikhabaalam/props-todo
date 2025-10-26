import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import ListGroup from './components/ListGroup'

const App = () => {

  

const [todos,setTodos]= useState(
[{id:1,text:"WakeUp"},
 {id:2,text:"Eat"},
 {id:3,text:"Code"},
 {id:4,text:"Sleep"},
 {id:5,text:"Wakeup"},
 {id:6,text:"Repeat"}
])

const[edit,setEdit]=useState({
  todo:{},
  isEidt:false
})
   
const removeTodo =(id)=>{
setTodos(todos.filter(todo =>todo.id !== id))
}

const addTodo = (text)=>{
  setTodos([{id:crypto.randomUUID(),text:text},...todos])
}

const editTodo = (todo)=>{

  setEdit({
    todo:todo,
    isEdit:true
  })


}
  const updateTodo = (updatedTodo)=>{
    setTodos(todos.map(todo =>
      {
        if (todo.id === updatedTodo.id){
          return updatedTodo
        }else{
          return todo
        }
    }))

    setEdit({todo :{}, isEdit: false})
  }


  

  
  return (
   <div>
     <Navbar/>
     <h1 className='text-2xl text-center font-bold py-4'>Todo App</h1>
     <Form addTodo={addTodo}edit={edit} updateTodo={updateTodo}/>
     <ListGroup todos={todos} removeTodo={removeTodo} editTodo={editTodo}/>
     
  </div>
  )
}

export default App
