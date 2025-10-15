import React, { useEffect, useState } from 'react'

const UseEffectExample = () => {
    const [count,setCount] = useState(0);
    // const handleClick = () =>{
    //     setCount( count => count  + 1);
    // }
    useEffect(() => {
        console.log("useEffect")
    },[])
  return (
    <div>
        {console.log("rendering")}
      <h1>Hello World UseEffectExample</h1>
      <h2>Count: {count}</h2>
      <button className='border px-3 my-3 text-2xl' onClick={() => setCount(count => count +1)}>+</button>
    </div>
  )
}

export default UseEffectExample
