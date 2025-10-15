import React from 'react'
import useFetch from './useFetch'

const PracticesCustom = () => {

const {todos,loading,error} = useFetch('https://jsonplaceholder.typicode.com/todos');


  return (
    <div>
        <h2>Custom Data Fetching</h2>
        {loading && <p>Loading Fetching</p>}
        {error && <p>{error}</p>}

        {todos && todos.map((todo) => {
           return (
             <ul>
                <li>{todo.title}</li>
            </ul>
           )
        })}

      
    </div>
  )
}

export default PracticesCustom
