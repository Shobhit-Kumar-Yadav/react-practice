import React from 'react'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Product from './pages/Product';
import Men from './pages/Men';
import Women from './pages/Women';
import { Route, Routes } from 'react-router-dom';
import Navbar1 from './components/Navbar1';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Kids from './pages/Kids';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar/>
      <Navbar1/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/coursse:courseId' element={<CourseDetails />} />

        <Route path='/product' element={<Product/>} >
          <Route path='men' element={<Men />} />
          <Route path='women' element={<Women />} />
          <Route path='kids' element={<Kids/>} />
        </Route>
        <Route path='*' element={<NotFound/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App;
