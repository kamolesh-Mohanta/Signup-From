
import React, { useState } from 'react'
import Todos from './Todos'
import From from './From'

const TodoApp = () => {
  const [todos, setTodos] = useState([]);

  const handleTodo = (todo) =>{
     if(!todo.title || !todo.desc){
      alert("Please Enter Title and Description");
      return
     }
      setTodos((previous) => {
      return[...previous,{id:Date.now(),todo}]
    })
    
  }
  const handleRemove = (id) => {
  setTodos((prev) => prev.filter((todo) => todo.id !== id));
  
}

  return (
    <div>
        <h2 className='text-6xl font-bold py-5'>Todo App</h2>
        <From onTodo={handleTodo}/>
        <Todos todos={todos} onRemove={handleRemove}/>
      
    </div>
  )
}

export default TodoApp
