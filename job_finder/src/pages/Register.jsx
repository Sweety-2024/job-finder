import React, { useState } from 'react'
import { BriefcaseBusiness } from "lucide-react";
import { CloudUpload } from "lucide-react";




const Register = () => {
const[users, setUsers]=useState([]);
const[name, setName]=useState("");
const[email, setEmail]=useState("");
const[pass, setPass]=useState("");
const[cpass, setCpass]=useState("");
const[skill, setSkill]=useState("");


const handleFrom=(e)=>{
e.preventDefault();

const user={
    name:name,
    email:email,
    pass:pass,
    cpass:cpass,
    skill:skill
    
}
setUsers([...users,user])

console.log(users);
setName("")
setEmail("")
setPass("")
setCpass("")
setSkill("")

localStorage.setItem("users",JSON.stringify(users));

if(pass!=cpass){
    alert("password is not matched")
}

}

  return (
    <div className='bg-blue-50 '>
    <div className='text-center py-5 '>
    <h1 className='text-6xl text-blue-950 py-5'>Create Your<span className='text-6xl ml-2 text-blue-600'>Account</span></h1>
    <p className='text-2xl text-gray-400'>Register to find your dream job or hire the best candidates!</p>

    <div className='bg-white   w-200 px-25 ml-60 mt-15 '>
    <div className='flex justify-center items-center gap-4 py-7'>
      <button className='flex items-center rounded-lg border border-gray-600 font-medium px-3 py-2 gap-2' >
        <BriefcaseBusiness className="w-8 h-8  text-blue-600"/>
       Register as job seeker</button>

         <button className='flex items-center border font-medium rounded-lg border-gray-600 px-3 py-2 gap-3' >
             <BriefcaseBusiness className="w-8 h-8  text-gray-600"/>
        Register as a employee</button>

        </div>
      <hr className=' border-gray-400 w-full  '/>
      {/*form */}
      <div className='p-4'>
     <form action="" onSubmit={handleFrom} className='flex flex-col gap-y-4'>
       <label className='text-start text-xl font-medium' htmlFor="name">Full Name</label>
        <input className='p-2 text-xl border border-gray-400 rounded-lg outline-0'
        type="text" name="name" id="name" placeholder='Full Name'
        value={name}
        onChange={(e)=>setName(e.target.value)} /> 
        <label className='text-start text-xl font-medium' htmlFor="email">Email Address</label>
         <input type="email" name="email" id="email" placeholder='Email Address'
         className='p-2 text-xl border border-gray-400 rounded-lg outline-0'
         value={email}
         onChange={(e)=>setEmail(e.target.value)} />
        <label className='text-start text-xl font-medium' htmlFor="password">Password</label>
         <input  type="password" name="name" id="name" placeholder='Password'
         className='p-2 text-xl border border-gray-400 rounded-lg outline-0'
         value={pass}
         onChange={(e)=>setPass(e.target.value)}/>
        <label className='text-start text-xl font-medium' htmlFor="Confirm password">Confirm password</label>
         <input type="password" name="Confirm password" id="Confirm password" placeholder='Confirm password'
         value={cpass} 
        className='p-2 text-xl border border-gray-400 rounded-lg outline-0'
        onChange={(e)=>setCpass(e.target.value)} />

         <label className='text-start text-xl font-medium' htmlFor="skill">skills <span>(optinal)</span></label>
         <input type="text" name="skill" id="skill"
        className='p-2 text-xl border border-gray-400 rounded-lg outline-0'
        value={skill}
        onChange={(e)=>setSkill(e.target.value)} />
   



         <div className='p-2 text-xl border border-gray-400 rounded-lg outline-0'>
        <span className='text-start flex '>Upload Resume(Optional)</span>
        <div className=' mt-4  flex items-center justify-center  '>
        <div className='flex items-center border  border-gray-400 rounded-lg'>
        <i className='pl-5'> <CloudUpload className="w-8 h-8  text-gray-600"/></i>
         <button className=' text-blue-600 px-6 py-2  '> Choose File</button>

         </div>                
         <span className='ml-4 text-gray-500'>Max 5MB</span>  


        </div>
         </div>
          <div className='mt-4'>
          <button type='submit' className='text-white text-xl font-normal px-14 py-2  bg-blue-600 rounded-xl'>Register Now</button>

          <p className='text-xl mt-4'>Already have an account? <a href="#" className='text-xl font-semibold text-blue-600'>Login</a></p>

          </div>
     </form>
    </div>
    </div>
    </div>
      </div>

  )
}

export default Register
