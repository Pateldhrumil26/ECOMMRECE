import React from 'react'

import Hero from '../components/hero'
import Products from '../components/products'
import OurPolicy from '../components/OurPolicy'
import About from '../components/About'
import Contact from '../components/Contact'

const Home = () => {
  return (

    <div>
     <Hero />
      <Products />
      <OurPolicy />
      <About /> 
      <Contact />
    </div>

  )
}

export default Home