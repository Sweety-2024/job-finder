import React from 'react'
import plane from'../assets/plane.png'
import trophy from'../assets/trophy.png'
import magnifier from'../assets/magnifier.png'
import appli from'../assets/appli.png'
import worker from'../assets/worker.png'
import application from'../assets/application.png'
import job from'../assets/job.png'





const About = () => {
  return (
    <div className='w-full bg-blue-50 h-full  '>
    <div className='px-20'>
    
    <h1 className='text-5xl font-bold py-6'>About Job Finder</h1>
   <p className='text-gray-700 font-medium py-4 max-w-2xl leading-7 '>Job Finder is a modern platform designed to connect job 
    seekers with the best career opportunities across various
     industries. Users can easily search and filter jobs by location,
      category, and skills to find the perfect match. With regularly 
     interface makes applying for jobs quick and hassle-free. Start your
      career journey confidently with Job Finder.</p>
    <button className="bg-blue-600 text-white text-base md:text-lg rounded-sm cursor-pointer font-medium px-6 py-2 ">
      Explore Jobs
    </button>

      </div>
      <div>

        {/*left*/}
<div className='flex justify-between gap-6 mx-10'>  
<div className='p-4'>
 <h2 className='text-3xl font-bold  '>Our Mission</h2>  
<div className="bg-white w-full flex flex-col md:flex-row gap-4 text-center h-40 rounded-xl mt-2    ">
  {/* Image */}
  <img
    src={plane}
    alt="mission"
    className="
      w-20 h-20 mb-10"/>
{/* Content */}
  <div className="text-center md:text-left p-4">
    <p className="text-gray-600 mb-4 max-w-xl text-center">
      Our mission is to simplify the job-hunting process by providing trusted job listings, smart search tools, and career-focused resources.
    </p>
    <button className="bg-blue-600 text-white text-base md:text-lg rounded-sm cursor-pointer font-medium px-6 py-2 ml-35 mb-4">
      Explore Jobs
    </button>
  </div>
</div>
</div>
{/*right*/}
<div className='bg-slate-50 px-6 mt-6'>
    <h3 className='text-3xl font-bold p-2'>Why Choose Us?</h3>
    <div className='flex gap-1  '>
    <div className='bg-white flex flex-col items-center justify-center text-center w-50 p-4 h-64 rounded-xl shadow-sm'>
    <img src={magnifier} alt="magnifier"
    className='w-20 h-20 contain' />
    <h4 className='font-bold text-xl'>Extensive Job Listing</h4>
    <p className='text-gray-500'>Access a wide range of up-to-date job listings across industries and locations.</p>

    </div>
    <div className='bg-white flex flex-col items-center justify-center text-center w-50 p-4 h-64 rounded-xl shadow-sm '>
    <img src={trophy} alt="trophy" 
    className='w-20 h-20'/>
    <h4 className='font-bold text-xl'>Top Companies</h4>
    <p className='text-gray-500  '>Access a wide range of up-to-date job listings across industries and locations.</p>

    </div>
    <div className='bg-white flex flex-col items-center justify-center text-center w-50 p-4 h-64 rounded-xl shadow-sm'>
    <img src={appli} alt="application"
    className='w-14 h-18' />
    <h4 className='font-bold text-xl'> Easy Application Processing</h4>
    <p className='text-gray-500'>Access a wide range of up-to-date job listings across industries and locations.</p>

    </div>
</div>
</div>
      </div>
    </div>
{/**/ }
<h3 className='text-3xl font-bold px-15'>How It Works</h3>
<div className='flex justify-between items-center mt-4 bg-white rounded-2xl mx-15 shadow-2xl'>
<div className=' flex gap-4 '>
<div className=''>
<img src={worker} alt="" 
className='w-40 h-40'/>
</div>
<div>
    <h2 className='font-bold text-xl py-4'>1. Create an Account </h2>
    <p className=' text-gray-500'>Create an account for better opportunities</p>
</div>
</div>
{/*2nd*/}
<div className=' flex gap-4'>
<div className=''>
<img src={job} alt="" 
className='w-40 h-40'/>
</div>
<div>
    <h2 className='font-bold text-xl py-4'>2. Create an Account </h2>
    <p className=' text-gray-500'>Create an account for better opportunities</p>
</div>
</div>
{/**3rd  */}
<div className='flex gap-3'>
<div className=''>
<img src={application} alt="" 
className='w-40 h-40'/>
</div>
<div>
    <h2 className='font-bold text-xl py-4'>3. Create an Account </h2>
    <p className=' text-gray-500'>Create an account for better opportunities</p>
</div>
</div>
</div>
</div>  
  )
}

export default About
