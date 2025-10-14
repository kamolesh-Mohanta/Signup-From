import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import TodoApp from './component/TodoApp'
import Count from './component/Count'
import ApiCard from './component/ApiCard'

function App() {
  

  return (
  
      <>
      
      {/* <TodoApp /> */}
    <h2 className='text-7xl'>Vite + React</h2>
      <Count/>
      <ApiCard />
      </>
  )
}

export default App
