import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import About from './pages/About'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Contact from './pages/Contact'
import Product from './pages/Product'

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/Product' element={<Product />} />
      </Routes>
    </div>
  )
}

export default App;
