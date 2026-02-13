import React, { useContext } from 'react'
import {Search} from "lucide-react"
import {ChevronDown} from "lucide-react"
import { JobContext } from './Jobcontext'



const Companies = () => {
const{jobs}=useContext(JobContext)
  return (
    <div className='bg-slate-50 min-h-screen px-10 overflow-hidden'>
    <div>
      <h1 className='text-6xl font-bold py-6'>Jobs</h1>
      <p className='text-gray-700 font-medium text-xl py-4  leading-7'>Explore thousands of job opportunities across industries.
       Filter by category, location, or keywords to find your perfect fit.</p>
    </div>
    <div className='flex justify-between items-center '>
    <div className='flex items-center shadow-sm bg-gray-100 bg-white gap-4 rounded-lg w-full md:max-w-xl lg:max-w-5xl'>
    <Search className="w-5 h-5 ml-4 text-gray-400"/>
    <input type="text" name="search" id="search" placeholder='Search for companies...'
     className='text-gray-700 p-2 w-full placeholder-gray-400 outline-0 '/>
    </div>
    {/**category */}
    <div>
  <div className="flex items-center justify-center gap-2 text-white font-semibold text-base md:text-lg bg-blue-600 hover:bg-blue-700 transition rounded-lg px-6 py-3"
>
    <button>All Category</button>
    <ChevronDown className="w-6 h-6 text-white font-medium" /> 
   </div>
   </div>
    </div>
   {/*card*/}
<div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

{jobs.map((job)=>(
<div key={job.id}>
<div className='bg-white shadow-lg flex gap-4 p-4 '>
<div>
 <img src={job.companyLogo} alt="" 
className='w-15 h-15'/>   
</div>
<div>
<p className='font-bold text-4xl'>{job.companyName}</p>
 <h1 className='font-bold text-lg text-gray-600'>{job.jobTitle}</h1>
<p className='text-xl text-gray-400'>{job.location}</p>
<button className=" bg-blue-50 border-1 text-blue-500 rounded-lg  font-bold text-2xl px-14 mt-4 py-2 ">
          {job.openings}
          </button>

</div>
</div>
</div>
))}
</div>

     </div>

  )
}

export default Companies;
