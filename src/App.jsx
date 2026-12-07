import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Menu from './Pages/Menu'
import Event from './Pages/Event'
import About from './Pages/About'
import Header from './Components/Header'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='bg-[#1E0C04] min-h-screen text-white'>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/events' element={<Event />} />
        <Route path='/about' element={<About />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
