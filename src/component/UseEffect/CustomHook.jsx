
import React, { useEffect, useState } from 'react'
import useFetch from './useFetch'
  
const DataFetch = () => {
  const {todos,loading,error} = useFetch('https://jsonplaceholder.typicode.com/todos');


   const loadingMsg = <p>Todo is Loading</p>
  return (
    <div>
    <h2>HEllo WOrld</h2>
    <h2>Todos</h2>
     {loading && loadingMsg}
    {error && <p>{error}</p>}
    { todos && todos.map((todo) => {
            return (
                <ul>
                    <li>Title: {todo.title}</li> 
                </ul>
            ) }) }

    </div>
  )
}

export default DataFetch
