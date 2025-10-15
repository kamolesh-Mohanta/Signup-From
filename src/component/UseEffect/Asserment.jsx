import React, { useEffect, useState } from 'react'

const Asserment = () => {
    const [todos,setTodos] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError]  = useState (null);

useEffect(() => {
     fetch('https://jsonplaceholder.typicode.com//users')
     .then((res) => {
        if(!res.ok){
            throw Error("Fetching is not success");
        }
        return res.json();
     }).then((data) => {
        setTodos(data);
        setLoading(false)
        setError(error)
     })
     .catch((error) => {
        setError(error.message);
        setLoading(false)
     })

},[])

  return (
    <div>
        <h3 className='text-4xl py-4'>User Management App</h3>
        {loading && <p>Fetching Loading</p>}
        {error && <p>{error}</p>}
        <div className='bg-gray-600 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3   px-3'>
            {todos && todos.map((todo) => {
            return (
               <div className=' '>
                 <ul className='bg-zinc-500 w-70  h-40 py-3 shadow-2xl rounded-xl my-4'>
                  <li>{todo.id}</li>
                    <li className='text-xl text-gray-800'>Name: {todo.name}</li>
                    <li>UserName: @{todo.username}</li>
                    <li className='text-red-300'>Email:{todo.email}</li>
                    <li>Phone: {todo.phone}</li>
                </ul>
               </div>
            )
        })}
        </div>

      
    </div>
  )
}

export default Asserment
