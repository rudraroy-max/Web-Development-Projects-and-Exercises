import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setname] = useState("Rudra");
  const handleclick =()=>{
    alert("Hey i am clicked")
  }

  const handleMouseover = ()=>{
    alert("i am a mouse over")
  }
  const handlechange = (e)=>{
    setname(e.target.value)
  }

  return (
    <>
      <div className="button">
        <button onClick={handleclick}>Click me</button>
      </div>

      <div className="red" onMouseOver={handleMouseover}>
        i am red
      </div>

      <input type="text" value={name} onChange={handlechange}/>
    </>
  )
}

export default App
