import React from 'react'
import './App.css'

function Doom(){
return <button type='submit' className='guvi'>GUVI</button>
}

function App() {
    const data={
        name:"raghava",
        since:2004,
        course:"FDFS"
    }

  return (
    <div className='container'>
        <h3>Welcome to React</h3>
        <ul>
            <li>{data.name}</li>
            <li>{data.since}</li>
            <li>{data.course}</li>
        </ul>
        <Doom/>
    </div>
  )
}

export default App