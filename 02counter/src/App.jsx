import { useState } from 'react'

import './App.css'
import { use } from 'react'

function App() {

  // let counter = 15

const [counter,setCounter]= useState(0)

  const addvalue=()=>{
    setCounter((prevcounter) => prevcounter + 1)
    setCounter((prevcounter) => prevcounter + 1)
    setCounter((prevcounter) => prevcounter + 1)
    setCounter((prevcounter) => prevcounter + 1)
    
  }

   const removevalue=()=>{
    setCounter((prevcounter) => prevcounter - 1)
    setCounter((prevcounter) => prevcounter - 1)
    setCounter((prevcounter) => prevcounter - 1)
    setCounter((prevcounter) => prevcounter - 1)
  }

  return (
    <>
    <h1>React {counter}</h1>
    <h2> counter value : {counter}</h2>
    <button onClick={addvalue}> add value </button> {" "}
    <button onClick={removevalue}>remove value</button>
    <p>footer: {counter}</p>
    </>
  )
}

export default App
