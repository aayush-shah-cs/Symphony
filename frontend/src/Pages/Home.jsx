import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Volume from '../Components/Volume'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import Hero from '../Components/Hero'

const Home = () => {
  return (
    <div className='w-full h-screen p-2 bg-gray-500 flex flex-col gap-1'>
      <Navbar />
      <Banner />
      <Hero />
      <Volume />
    </div>
  )
}

export default Home
