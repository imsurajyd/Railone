import React from 'react'
import Hero from '../components/home/Hero'
import About from '../components/home/About'
import Features from '../components/home/Features'

const Home = () => {
  return (
    <div className='w-full h-full dark:bg-[#0B0F19]'>
        <Hero />
        <About />
        <Features />
    </div>
  )
}

export default Home