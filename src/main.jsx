import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './layout/navbar'
import Services from './sections/Services'
import Stats from './sections/Stats'
import WhyUs from './sections/WhyUs'
import Contact from './sections/Contact'
import Footer from './footer'
import Header from './sections/Header'
import About from './sections/About'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />

    <Header />

    <About />

    <Services />

    <Stats />

    <WhyUs />

    <Contact />

    <Footer />
  </StrictMode>,
)
