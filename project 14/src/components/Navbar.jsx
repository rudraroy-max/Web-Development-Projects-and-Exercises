import React from 'react'
import Button from './Button'

function navbar({count}) {
  return (
    <div>
      Navbar
      <Button count={count}/>
    </div>
  )
}

export default navbar
