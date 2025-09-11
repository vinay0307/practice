import React, { createContext } from 'react'
import B from './B'
const GreetContext=createContext();
const A = () => {
    const Greet="Hello"
  return (
    <div>
        <GreetContext.Provider value={Greet}>
<B/>
             
        </GreetContext.Provider>
     
         </div>
  )
}
export {GreetContext}
export default A
