import React, { useState } from 'react'

const From = (props) => {
    const [todo, setTodo] = useState({title: '',desc: ''});
    const {title,desc} = todo
    const handleSubmit = (e) => {
        e.preventDefault();
        props.onTodo(todo);
        setTodo({title:'',desc:''});
    }
    const handleChange = (e) => {
        const name =e.target.name;
        setTodo((prev) => {
            return {...prev, [name]: e.target.value}
            
        })
    }

  return (
   <form className='bg-gray-500 my-3 rounded-xl w-150' onSubmit={handleSubmit}>
    <div className='text-start mx-5 py-4'>
        <label htmlFor='title'className='text-2xl text-start '>Title: </label>
        <input type='text' id='title' name='title' className='bg-white w-87 h-12 rounded-2xl outline-none text-black text-lg px-3 mx-19' value={title} onChange={handleChange}/>
    </div>
    <div className='text-start mx-5 py-2 flex items-center'>
        <label htmlFor='desc' className='text-2xl   items-center text-start'>Description: </label>
        <textarea type='text' id='desc' name='desc' className='bg-white w-87 h-18 rounded-2xl outline-none text-black  text-lg px-3 mx-2 items-center py-5  resize-none' value={desc} onChange={handleChange}/>
    </div>
    <button type='submit' className='bg-orange-400 px-20 py-3 my-3 text-center text-xl rounded-2xl font-semibold hover:bg-green-500 transition-all duration-300 hover:text-black'>Add Todo</button>
   </form>
  )
}

export default From
