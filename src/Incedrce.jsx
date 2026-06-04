import React, { useState } from 'react'

function Incedrce() {

    const[count,setCount]=useState(0)
    const Increment=()=>{
        setCount(count+1)
    }
    const Decrement=()=>{
        setCount(count-1)
    }
    const Reset=()=>{
        setCount(0)
    }
  return (
    <div class="name">
        <h2>count :{count}</h2>
        <button onClick={Increment}>Increment</button>
        <button onClick={Decrement}>Decrement</button>
        <button onClick={Reset}> Reset</button>
    </div>
  )
}

export default Incedrce