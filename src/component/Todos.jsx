import React from 'react'
import Todo from './Todo'

const Todos = (props) => {
    
  return (
    <section>
        {props.todos.map((todo) => (
            <Todo key={todo.id} todo={todo.todo}  id={todo.id} onRemove={props.onRemove}/>
        ))}
      
    </section>
  )
}

export default Todos
