import React, {useState} from 'react'

const App = () => {
  const [count, setCount]= useState(0);
 const handleClick=()=>{
  setCount(count+1)
 }
 const handleClicks=()=>{
  setCount(count-1)
 }
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleClick}>+</button>
      <button onClick={handleClicks}>-</button>
    </div>
  )
}

export default App
