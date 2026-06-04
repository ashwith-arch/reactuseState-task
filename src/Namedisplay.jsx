import React, { useState } from 'react'

function Namedisplay() {
    const[Namedisplay,setNamedisplay]=useState("")

  return (
    
    <div class="name">
        <input type="text" placeholder='enetr your name' value={Namedisplay} onChange={(e)=> setNamedisplay(e.target.value)} />
   <h2>Hello: {Namedisplay|| "Guest"}</h2>
    </div>

  )
}

export default Namedisplay
