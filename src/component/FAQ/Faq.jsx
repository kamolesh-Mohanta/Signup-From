import React, { useState } from 'react'

const Faq = ({id,title,desc}) => {
    const [visible,setVisible] = useState(false);
  return (
    <article >
        
       <div className='bg-gray-500 py-3 '>
        <h4 className='text-lg'>{title}</h4>
        <button  className='border px-2 my-2 bg-green-300 text-black text-xl'  onClick={() => setVisible(!visible)}>
            {visible ? "-":"+"}
        </button>
       <div>
          {visible && <p >{desc}</p>}
       </div>
       </div>
      
    </article>
  )
}

export default Faq
