import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import "bootstrap-icons/font/bootstrap-icons.css";
import Head from './Components/Head'
import Login from './Components/Login'
import Register from './Components/Register'
import Hero from './Components/Hero'
import About from './Components/About'
import ContactUs from './Components/ContactUs'
import OurImpact from './Components/OurImpact'
import HowWeWork from './Components/HowWeWork'
import SuccessStories from './Components/SuccessStories'
import FocusArea from './Components/FocusArea'
import FeaturedProjects from './Components/FeaturedProjects'
import Donate from './Components/Donate' 
import WhyChooseSection from './Components/WhyChooseSection'
import Footer from './Components/Footer'
import UpcomingEvents from './Components/UpcomingEvent'
import Gallery from './Components/Gallery'
import OurTeam from './Components/OurTeam'
import PartnersSection from './Components/PartnerSection'
import BecomeVolunteer from './Components/BecomeVolunteer'
function App() {
  const [count, setCount] = useState(0)

  return (
   <><div className='container-fluid main-box'>
    <BrowserRouter>
      <div className="container-fluid main-box">
        <Head />
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <OurImpact />
                <About/>
                <FocusArea />
                <FeaturedProjects />
                <SuccessStories />
                <Donate />
                <ContactUs/>
                <WhyChooseSection />
                <UpcomingEvents/>
                <Gallery/>
                <OurTeam/>
                <PartnersSection/>
                <BecomeVolunteer/>
                <Footer/>
              </>
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
           <Route path="/donate" element={<Donate />} />
           <Route path="/volunteer" element={<BecomeVolunteer />} />
           <Route path="/team" element={<OurTeam />} />
           <Route path="/supporters" element={<PartnersSection/>} />
        </Routes>
      </div>
    </BrowserRouter>
   
   </div>
   </>
  )
}

export default App

