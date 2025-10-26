import React, { useEffect, useState } from 'react'


const Form = ({addTodo,edit,updateTodo}) => {

    const [text,setText]=useState("")

    const handelSubmit=(e)=>{
        e.preventDefault()

       if(edit.isEdit === false){
        addTodo(text)

       }else{
        updateTodo({id: edit.todo.id,text})
       }
        setText("")

    }

    useEffect(()=>{
        setText(edit.todo.text)
    },[edit])

    

  return (
     <div className='p-8'>
       <form onSubmit={(e)=>handelSubmit(e)} className='border border-gray-200 p-4 my-8  w-full'>
      <input value={text} onChange={(e)=>setText(e.target.value)} className='border border-gray-200 p-2 my-4 w-full ' type="" placeholder='Message..' />
      <button className='bg-green-400 p-2 w-full   rounded-md cursor-pointer hover:bg-green-600'>Save</button>
     </form>
    </div>
    
  )
}

export default Form
