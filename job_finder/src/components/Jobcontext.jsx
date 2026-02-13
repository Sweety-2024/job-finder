import React, { createContext,  use,  useState } from 'react'
import amazon from "../assets/amazon.png"
import google from "../assets/google.png"
import microsoft from "../assets/microsoft.png"
import wipro from "../assets/wipro.png"
import hcl from "../assets/hcl.png"
import infosys from "../assets/infosys.png"
import ibm from "../assets/ibm.jpg"
import tcs from "../assets/tcs.jpg"
import flipkart from "../assets/flipkart.png"
import capgemini from "../assets/capgemini.jpg"






export const JobContext = createContext(); // Context


const Jobcontext = ({children}) => {
const[location,setLocation]=useState("Location")
const[category,setCategory]=useState("All Category ")
const [search,setSearch]=useState("")




const jobs = [
  {
    id: 1,
    companyLogo: google,
    jobTitle: "Software Engineer",
    companyName: "Google",
    location: "Bangalore, India",
    category: "IT & Software",
    salary: "₹12,00,000 ",
    applyText: "Apply Now",
    openings: "120+"

  },
  {
    id: 2,
    companyLogo: microsoft,
    jobTitle: "Frontend Developer",
    companyName: "Microsoft",
    location: "Hyderabad, India",
    category: "IT & Software",
    salary: "₹10,50,000 ",
    applyText: "Apply Now",
        openings: "100+"

  },
  {
    id: 3,
    companyLogo: amazon,
    jobTitle: "Backend Developer",
    companyName: "Amazon",
    location: "Pune, India",
    category: "IT & Software",
    salary: "₹11,00,000 ",
    applyText: "Apply Now",
        openings: "90+"

  },
  {
    id: 4,
    companyLogo: wipro,
    jobTitle: "UI/UX Designer",
    companyName: "Wipro",
    location: "Remote",
    category: "Design",
    salary: "₹8,00,000 ",
    applyText: "Apply Now",
        openings: "200+"

  },
  {
    id: 5,
    companyLogo:flipkart,
    jobTitle: "Data Analyst",
    companyName: "Flipkart",
    location: "Delhi, India",
    category: "Finance",
    salary: "₹9,00,000 ",
    applyText: "Apply Now",
        openings: "450+"

  },
  {
    id: 6,
    companyLogo: infosys,
    jobTitle: "React Developer",
    companyName: "Infosys",
    location: "Noida, India",
    category: "IT & Software",
    salary: "₹8,50,000 ",
    applyText: "Apply Now",
        openings: "290+"

  },
  {
    id: 7,
    companyLogo: tcs,
    jobTitle: "DevOps Engineer",
    companyName: "TCS",
    location: "Chennai, India",
    category: "IT & Software",
    salary: "₹9,80,000 ",
    applyText: "Apply Now",
        openings: "400+"

  },
  {
    id: 8,
    companyLogo: wipro,
    jobTitle: "QA Tester",
    companyName: "Accenture",
    location: "Mumbai, India",
    category: "IT & Software",
    salary: "₹7,20,000 ",
    applyText: "Apply Now",
        openings: "140+"

  },
  {
    id: 9,
    companyLogo:hcl,
    jobTitle: "System Administrator",
    companyName: "HCL",
    location: "Bangalore, India",
    category: "IT & Software",
    salary: "₹6,50,000 ",
    applyText: "Apply Now",
        openings: "300+"

  },
  {
    id: 10,
    companyLogo: microsoft,
    jobTitle: "Full Stack Developer",
    companyName: "Cognizant",
    location: "Pune, India",
    category: "IT & Software",
    salary: "₹10,00,000 ",
    applyText: "Apply Now",
        openings: "600+"

  },
  {
    id: 11,
    companyLogo: ibm,
    jobTitle: "Business Analyst",
    companyName: "IBM",
    location: "Delhi, India",
    category: "Finance",
    salary: "₹9,20,000 ",
    applyText: "Apply Now",
        openings: "400+"

  },
  {
    id: 12,
    companyLogo: capgemini,
    jobTitle: "Product Manager",
    companyName: "Capgemini",
    location: "Hyderabad, India",
    category: "Management",
    salary: "₹14,00,000 / Year",
    applyText: "Apply Now",
        openings: "150+"

  },
];
const locations = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Chennai",
  "Kolkata",
  "Hyderabad",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow"
];


const handle=(loc)=>{
setLocation(loc)
}
{/*Category code*/}
const categories = [
  "IT & Software",
  "Marketing",
  "Design",
  "Finance",
  "Sales",
  "Human Resources",
  "Education",
  "Engineering",
  "Customer Support"
];

const handleCategory=(cate)=>{
    setCategory(cate)
}


    
  return (
    <>
    <JobContext.Provider value={{
      search,
      setSearch,
        location,
        setLocation,
        category,
        setCategory,
        locations,
        categories,
        jobs,
 }}>
      {children}
    </JobContext.Provider>

    </>
  )
}

export default Jobcontext
