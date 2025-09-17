import React from 'react'
import Images from"./assests/join-us.jpg"

const Jobs = () => {
  return (
    <div className='container p-5'>
        <div className='row pt-5'>
            <div className="col-12 col-lg-6 mt-4">
                <h1 style={{color:"gray",fontSize:"40px",fontFamily:"Arial,Times New Roman"}}>Vacancies available for</h1>
            
            <h1 style={{fontSize:"40px",fontFamily:"Arial,Times New Roman",marginTop:"4px"}}><span style={{color:"orange"}}>Web Developers</span> and</h1>
            <h1 style={{fontSize:"40px",fontFamily:"Arial,Times New Roman",marginTop:"4px"}}><span style={{color:"blue"}}>Android Developers</span> In</h1>
             <h1 style={{fontSize:"40px",fontFamily:"Arial,Times New Roman",marginTop:"4px"}}>Jalandhar</h1>
             <h3 className='mt-4'>
                Competitive salary based on skills.
             </h3>
             <h3 className='mt-4'>
                Standard working hours: 8 hours per day.
             </h3>
             <a className='mt-4' href="https://api.whatsapp.com/send/?phone=919780259545&text&type=phone_number&app_absent=0">Apply Now</a>

        </div>
        <div className="col-12 col-lg-6">
            <img src={Images} alt="" className='w-100'/>
        </div>
        </div>
        
        

        
        
      
    </div>
  )
}

export default Jobs
