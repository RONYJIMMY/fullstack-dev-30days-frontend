import React, { useState } from 'react'

function Greeting() {
      const [name, setName] = useState("")
      const [message, setMessage] = useState("")
    
      const handleGreet = async ()=> {
          const res = await fetch(`http://localhost:8080/api/greet?name=${name}`);
          // const text = await res.text(); // plain text response
          const text = await res.json(); //json response
          console.log(text.message)
          setMessage(text.message);
      }
    
      return (
        <div style={{padding: 20}}>
          <h2>Greeting App</h2>
          <input value={name} onChange={e=> setName(e.target.value)} placeholder='Enter name' />
          <button onClick={handleGreet}>Greet</button>
          <p>{message}</p>
        </div>
      )
}

export default Greeting
