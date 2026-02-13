import { BriefcaseBusiness } from "lucide-react";
import {  NavLink, useNavigate } from "react-router-dom";





const Navbar = () => {
    const navigate = useNavigate();
  
  return (
<>
<div className='bg-blue-50 h-17 w-full z-100 sticky top-0 flex shadow-md justify-between p-8 '>
{/*logo*/ }
<h3 className=' flex items-center   '>
<BriefcaseBusiness className="w-8 h-8  text-blue-600"/>
<span className='text-blue-900 font-bold text-2xl gap-x-6 '>Job</span>
<span className='text-blue-600 font-bold text-2xl '>Finder</span>
</h3>
{/*menu */}
 <div className='flex items-center gap-5 '>
    <a href="#" className='font-medium hover:text-blue-600'>Home</a>
     <a href="#" className='font-medium'>Jobs</a>
     <NavLink
  to="/companies"
  className={({ isActive }) =>
    isActive
      ? "font-medium text-white bg-blue-600 px-4 py-2 rounded-md"
      : "font-medium hover:border  hover:text-white rounded-md hover:bg-blue-600  px-4 py-2 transition"
  }
>
  Companies
</NavLink>


    <NavLink
  to="/about"
  className={({ isActive }) =>
    isActive
      ? "font-medium hover:text-white hover:bg-blue-600 px-4 py-2 rounded-md transition"
      : ""
  }
>
  About
</NavLink>


    <a href="#" className='font-medium'>Login</a>
    <button className='bg-blue-500  text-white rounded-xl px-4 py-2'
    onClick={() => navigate("/register")}>Register</button>
</div>
</div>




</>
  )
}

export default Navbar