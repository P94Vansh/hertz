import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'

function App() {
  
  const urls=["https://images.hertz.com/content/dam/irac/Overlay/Asia/tiles/EarlySummer25_EN.jpg",
    "https://images.hertz.com/content/dam/irac/Overlay/Asia/tiles/General_EN.jpg",
    "https://images.hertz.com/content/dam/irac/Overlay/Asia/tiles/AsiaGPR26_EN.jpg"]
  return (
    <>
      <div className='pt-4'>
        <Header />
      </div>
      <Hero/>
      <div>
        <div className='flex gap-10 justify-center items-center mt-8'>
          {
            urls.map((item,index)=>(
              <img key={index} src={item}/>
            ))
          }
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default App
