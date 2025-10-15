
import React, { useEffect, useState } from 'react'
  const loadingMsg = <p>Todo is Loading</p>
const DataFetch = () => {
  const [todos,setTodos] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
    useEffect(() => {
         setTimeout(() => {
            fetch('https://jsonplaceholder.typicode.com/todos')
        .then((res) => {
            if(!res.ok){
                throw Error("Fetching is not successful");
            }
            return res.json();
        })
        .then((data) => {
            setTodos(data);
            setLoading(false);
            setError(null);
        })
        .catch((error) => {
            setError(error.message);
            setLoading(false)
        })
         },2000)

    },[])

   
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
