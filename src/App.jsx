import React from 'react'
import Navbar from './components/Navbar'
import Work from './components/Work'
import Stripes from './components/Stripes'
import Products from './components/Products'
import Marquees from './components/Marquees'
import Cards from './components/Cards'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';



const App = () => {
  const locomotiveScroll = new LocomotiveScroll(); {/* Yeh lagane se meri website smooth ho jati h */}

  return (
    <div className='w-full h-full bg-zinc-900 text-white '  >{/* yaha humne satoshi variable font download karke apply kiya h */}
      <Navbar />
      <Work />
      <Stripes />
      <Products />
      <Marquees />
      <Cards />
      <Footer />
      </div>
  )
}

export default App