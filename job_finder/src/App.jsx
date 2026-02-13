import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Feature from './components/Feature'
import Latestjob from './components/Latestjob'
import amazon from "./assets/amazon.png"
import google from "./assets/google.png"
import microsoft from "./assets/microsoft.png"
import wipro from "./assets/wipro.png"
import { Routes,Route } from "react-router-dom";
import Register from './pages/Register'
import Hero from './components/Hero'
import JobProvider from './components/Jobcontext'; // correct import
import About from './components/About'
import Companies from './components/Companies'




function App() {
  return (
    <JobProvider>
    <div>

    <Navbar/>
    <Routes>
  <Route path="/"element={
    <>  

        <Hero/>

        <Feature   />
  
      <Latestjob/>
</>
    }
  />

  <Route path="/register" element={<Register />} />
  <Route path="/about" element={<About />} />
  <Route path="/companies" element={<Companies/>}/>
      </Routes>
    </div>
   </JobProvider>


  )
}

export default App
