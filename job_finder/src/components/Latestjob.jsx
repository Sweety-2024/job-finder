import {MapPin} from "lucide-react"
import { JobContext } from "./Jobcontext"
import { useContext } from "react"


const Latestjob = () => {
    const{jobs}=useContext(JobContext)
  
  return (
    <>
    <h1 className='m-6 font-bold text-2xl'>Latest Job</h1>
    <div className='flex flex-col gap-2'>
{jobs.map(job => (
  <div
    key={job.id}
    className="flex justify-between items-center bg-gray-50 shadow-lg p-4 mx-6 rounded-lg"
  >
    <div className="flex items-center gap-4">
      <img src={job.companyLogo} alt={job.companyName} className="w-12 h-12" />

      <div>
        <h2 className="font-semibold">{job.jobTitle}</h2>
        <div className="flex items-center gap-1 text-gray-600">
          <MapPin className="w-4 h-4 text-blue-600" />
          <span>{job.companyName}</span>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-6">
      <span className="font-semibold text-lg">{job.salary}</span>
      <button className="bg-blue-600 text-white px-6 py-2 rounded-md">
        View Details
      </button>
    </div>
  </div>
))}

 </div>
 </>
  )
}

export default Latestjob
