import React,{useState,useEffect} from 'react'

const useFetch = (url) => {
    const [todos,setTodos] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
    useEffect(() => {
         setTimeout(() => {
            fetch(url)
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

  return {todos,loading,error}
}

export default useFetch
