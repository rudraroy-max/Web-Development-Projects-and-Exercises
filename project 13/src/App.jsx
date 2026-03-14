import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Login from './components/Login'
import Navbar from './components/Navbar'

function App() {
  const router= createBrowserRouter([
        {
          path:"/",
          element:<><Navbar/><Home/></>
        },
        {
          path:"/login",
          element:<><Navbar/><Login/></>
        },
    ])

  return (
    <>
      
      <RouterProvider router={router} />
    </>
  )
}

export default App
