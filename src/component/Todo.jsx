import React from 'react'
import { AiFillDelete } from "react-icons/ai";
import TodoApp from './TodoApp';

const Todo = (props) => {
    const {title,desc} = props.todo;
    const {id} = props;
  const handleClick = (id) => {
    props.onRemove(id);
  }
  return (
    <article>
        <div className='bg-gray-500 w-150 h-auto py-4 text-start '>
            <div className='bg-gray-900 px-2 mx-3 rounded-xl  py-3 h-auto hover:bg-gray-950 transition-colors duration-300'>
              <h3 className='text-2xl mx-4 text-white'>{title}</h3>
            <p className='text-lg mx-4 text-white'>{desc}</p>
            <div className='text-2xl text-end px-3'>
                <button className='text-red-500 cursor-pointer' onClick={() =>{handleClick(id)}}>
                 <AiFillDelete />
                </button>
            </div>
            </div>
        </div>
      
    </article>
  )
}

export default Todo
