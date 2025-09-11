import React from 'react'
import { GreetContext } from './A'

const C = () => {
    
  return (
    <div>
     <GreetContext.Consumer>

{
    (val)=>{
        return<h1> Greet: {val}</h1>
    }
}

     </GreetContext.Consumer>
    </div>
  )
}

export default C
