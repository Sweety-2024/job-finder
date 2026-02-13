import {Building} from "lucide-react"
import {MapPin} from "lucide-react"
import { useContext } from "react"
import { JobContext } from "./Jobcontext"



const Feature = ({}) => {
  const{jobs,search,location,category}=useContext(JobContext)


const filterJobs = jobs.filter((job) => {
  const matchesSearch =
    (job.jobTitle || "").toLowerCase().includes((search || "").toLowerCase()) ||
    (job.companyName || "").toLowerCase().includes((search || "").toLowerCase());

  const matchesLocation =
    location === "Location" || location === "All" || 
    (job.location || "").toLowerCase().includes(location.toLowerCase());

    /*const matchCategory=
    category==="All Category" || category==="All" ||
    (job.category|| "").toLowerCase().includes(category.toLowerCase());*/

  return matchesSearch && matchesLocation ;
});


  return (
    <>
     <h1 className='m-5 font-bold text-2xl'>Featured Job</h1>
     <div className='flex flex-wrap '>
      {filterJobs.length===0?(
      <p className="ml-8 mt-10 text-gray-500">
                    No jobs found 😔
       </p>
    ):(
    filterJobs.map((job)=>(
       <div key={job.id}>

      <div className='bg-white w-75 h-72 p-5 flex flex-col gap-y-2.5 mt-10 ml-8 shadow-xl rounded-xl  '>
        {/*title*/ }
        <div className='flex items-center gap-2 pt-2 '>
            <img src={job.companyLogo}
         alt="jobs" 
             className="object-contain w-16 h-16"/>

         <h1 className='font-bold text-xl'>{job.jobTitle}</h1></div>
        <hr className="border-gray-300 border-t" />
        {/*title*/ }
         <div className='flex items-center gap-2'><Building className='w-5 h-5 text-gray-600' /> 
          <span className='font-bold text-xl'>{job.companyName}</span></div>
         <div className='flex items-center gap-2'><MapPin className="w-5 h-5 text-blue-600" />
         <span className='text-xl'>{job.location}</span></div>
         <hr className="border-gray-300 border-t" />
        {/*title*/ }
        <div className='font-bold text-xl'>{job.salary}<span className='text-gray-500 font-normal'>/Year</span></div>
        <button className=" bg-blue-600 text-white rounded-sm font-medium px-12 py-2">
          {job.applyText}
          </button>

     </div>
          </div>
          ))
        )}
</div>
           <hr className="border-gray-400 mt-4 mx-8" />
     
   
    </>
        
  )
}


export default Feature
