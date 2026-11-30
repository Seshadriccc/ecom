import React from 'react'
import Header from './component/header/header'
import Footer from './component/footer/footer'
import Register from './component/pages/register'
import Signin from './component/pages/signin'
import Home from './component/pages/home'
import{ BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import About from './component/pages/about'


export default function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/about" element={<About />} />
        
      </Routes>
      <Footer />
    </div>
  )
}
