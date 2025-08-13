import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import brandLogo from './assets/images/brand_logo.png';
import './App.css'
import Navbar from './component/Navbar';
import Hero from './component/Hero';

function App() {


  return (
    <div>
    <Navbar/>
    <Hero/>
    </div>
    
  )
}

export default App
