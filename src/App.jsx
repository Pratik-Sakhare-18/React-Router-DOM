import React from 'react'
import Home from './views/Home'
import Login from './views/Login'
import Signup from './views/signup'
import Dashboard from './views/Dashboard'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
