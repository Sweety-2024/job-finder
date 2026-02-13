import React, { useContext, useState } from 'react'
import {Search} from "lucide-react"
import {MapPin} from "lucide-react"
import {ChevronDown} from "lucide-react"
import {LayoutGrid} from "lucide-react"
import { JobContext } from './Jobcontext'; // adjust the path



const Hero = () => {
const[open,setOpen]=useState(false);
const[opencategory,setOpenategory]=useState(false)



    const {
    search,
    setSearch,
    location,
    setLocation,
    locations,
    category,
    setCategory,
    searchloc,
    setSearchloc,

    categories,
    
  } = useContext(JobContext);



const handle = (loc) => {
  setLocation(loc);
  setOpen(false);
};

const handleCategory = (cate) => {
  setCategory(cate);
  setOpenategory(false);
};


  return (
    <>
     {/*hero-section */}
<div className='bg-slate-100 h-80'>
{/*heading */}
<div className='text-center p-10'>
<h1 className='text-5xl font-bold text-gray-600'>Find Your     
<span className='text-5xl text-blue-500 font-bold ml-2' >Dream Job</span></h1>
<p className='text-gray-400 mt-5 font-medium text-xl'>Find your dream job and build your future with the right opportunities.</p>
</div>
{/*searchbar */}
<div className='bg-white h-16 flex justify-center items-center ml-40 w-225 rounded-xl py-4  gap-2'>
 <div className="flex items-center   border border-gray-300 rounded-lg  w-60">
  <Search className="w-5 h-5 ml-4 text-gray-400"
  />
  <input
    type="text"
    placeholder="Search job titles"
    className="p-2 w-full outline-none"
      value={search} 
      onChange={(e)=>setSearch(e.target.value)}

  />
</div>
{/*location*/}
<div className='relative w-60'>
 <div onClick={()=>setOpen(!open)} 
 className="flex items-center justify-between border p-2 border-gray-300 rounded-lg  w-60">
  <div className='flex items-center gap-2'>
    <MapPin className="w-5 h-5 text-gray-400" />
  <span className='font-semibold'>{location}</span>
</div>
 <i><ChevronDown className="w-5 h-5 text-gray-400"/></i>
  
</div>
      {open && (
        <div className="absolute mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-md z-10">
          {locations.map((loc) => (
            <div
              key={loc}
              onClick={() => handle(loc)}
              className="p-2 hover:bg-gray-100 cursor-pointer" >
              {loc}
            </div>
          ))}
        </div>
      )}
    </div>


{/*all category*/}
<div className='relative'>
 <div className="flex items-center justify-between border p-2  border-gray-300 rounded-lg  w-60"
 onClick={()=>setOpenategory(!opencategory)}>
  <div className='flex items-center gap-2'>
    <LayoutGrid  className="w-5 h-5 text-gray-400" />
  <span className='font-semibold'>{category}</span>
</div>
 <i><ChevronDown className="w-5 h-5 text-gray-400" /></i> 
</div>
{/*category code dropdown*/}
{opencategory &&(
  <div className='w-full absolute bg-white mt-2 border border-gray-200 rounded-lg '>

{categories.map((cate)=>(
<div 
   key={cate}
   onClick={()=>handleCategory(cate)}
   className='py-2 px-3 cursor-pointer'>
    {cate}
    </div>
))}
</div>
)}
</div> 


{/*search*/}

  <button  className="bg-blue-600 text-white text-xl rounded-sm cursor-pointer font-medium px-5 py-2"
  onClick={()=>setSearch(search)}>
    
    Search 
  </button>


</div>

{/*buttons*/}
<div className="mt-4 flex justify-center gap-1 ">
  <button className="text-white bg-blue-600 rounded-sm font-medium px-5 py-2">
    All Jobs
  </button>
  <button className="bg-white hover:bg-blue-600 hover:text-white rounded-sm font-medium px-5 py-2">
    Full Time
  </button>
  <button className="bg-white hover:bg-blue-600 hover:text-white rounded-sm font-medium px-5 py-2">
    Part Time
  </button>
  <button className="bg-white hover:bg-blue-600 hover:text-white rounded-sm font-medium px-5 py-2">
    Remote
  </button>
  <button className="bg-white hover:bg-blue-600 hover:text-white rounded-sm font-medium px-6 py-2">
    Internships
  </button>
</div>
     </div>

    </>
  )
}

export default Hero;
