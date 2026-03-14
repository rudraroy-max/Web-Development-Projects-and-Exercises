import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showbtn, setshowbtn] = useState(false)
  const [todos, setTodos] = useState([
    {
      title: "hey",
      desc: "this is 1st todo"
    },
    {
      title: "hey2",
      desc: "this is 2nd todo"
    },
    {
      title: "hey3",
      desc: "this is 3rd todo"
    },
    {
      title: "hey4",
      desc: "this is 4th todo"
    }
  ])

  const Todo = ({ todo }) => {
    return (
      <>
        <div className='todo'>{todo.title}</div>
        <div className='todo'>{todo.desc}</div>
      </>
    )
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      {showbtn ? <button>will be shown when showbtn is true</button> : "thenga"}
      {todos.map(todo => {
        //return <Todo key={todo.title} todo={todo}/>
        return (
          <>
            <div className='todo'>{todo.title}</div>
            <div className='todo'>{todo.desc}</div>
          </>
        )
      })}
      <div className="card">
        <button onClick={() => setshowbtn(!showbtn) + setCount(count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
