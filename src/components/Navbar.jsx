import React from 'react'
import "../../src/index.css"
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='Navbar'>
      <Link to={'/'} style={{color:'white',textDecoration:'none'}}>Home</Link>
      <Link to={'/signup'} style={{color:'white',textDecoration:'none'}}>Signup</Link>
      <Link to={'/login'} style={{color:'white',textDecoration:'none'}}>Login</Link>
      <Link to={'/dashboard'} style={{color:'white',textDecoration:'none'}}>Dashboard</Link>
    </div>
  )
}

export default Navbar
