import React from 'react'
import ListGroupItem from './ListGroupItem'

const ListGroup = ({todos,removeTodo,editTodo}) => {
  return (
   
     <ul >        
          {
            todos.map(todo =>{
                return<ListGroupItem key={todo.id} todo={todo} removeTodo={removeTodo} editTodo={editTodo}/>
            })
          }       
    
        
     </ul>
  )
}

export default ListGroup
