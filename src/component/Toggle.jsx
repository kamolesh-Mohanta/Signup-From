import React, { useState } from 'react'

const Toggle = () => {
    const [visible,setVisible] = useState(true);
    
  return (
    <div className='m-1 p-1 text-xl bg-pink-300'>
    {visible && ( <p >Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, totam ut. Iste distinctio suscipit sapiente unde praesentium nisi recusandae asperiores fugiat similique at eum totam temporibus eveniet, cum non nulla.</p> )}
   <div className='py-3'>
      <button className='mx-2 border-2 px-2 bg-amber-400' onClick={() => setVisible(!visible)}>{visible ? "Hide":"Show" }</button>
     {/* <button className='mx-1 border-2 px-2 bg-amber-400' onClick={() => setVisible(false)}>Hide</button> */}
   </div>
    </div>
  )
}

export default Toggle
