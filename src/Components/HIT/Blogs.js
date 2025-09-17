import React from 'react'
import banner2 from "./assests/Best-Web-hosting.jpg";

const Blogs = () => {
  return (
    <div className='container p-5'>
        <div className='row'>
        <div className='col-12 col-lg-4 mb-4'>
            <div className="card">
               
                <div className="card-body">
                    <h4 className="card-title"style={{color:"aqua",fontSize:"14px"}}>Welcome to Discover Solutions</h4>
                    <h2 className='card-title'>Your Gateway To Online Success</h2>
                    <p className="card-text">Are you ready to expand your reach, connect with more customers, and boost your sales? Discover of Solutions is here to make it happen.</p>
                    <button style={{color:"aqua",padding:"5px",borderRadius:"10px",backgroundColor:"aquamarine"}}><a style={{textDecoration:"none"}} href="https://mydiscover.supersite2.myorderbox.com/web-hosting/index.php">Contact Us</a></button>
                </div>

            </div>
           
            
        </div>
         <div className='col-12 col-lg-8'>
                <img src={banner2} alt="" className='img-fluid rounded-shadow'/>
            </div>
        </div>
        <section>
            <h3 style={{fontSize:"20px"}}>Recent Posts</h3>
            <ul>
                <li style={{color:'aqua',fontSize:"20px",fontFamily:"Arial, Times New Roman"}}>
                    The Best Appointment Scheduling and Booking Software
                </li>
                 <li style={{color:'aqua',fontSize:"20px",fontFamily:"Arial, Times New Roman"}}>
                   Jobs for Flutter Developer | Join Discover of Solutions
                </li>
                 <li style={{color:'aqua',fontSize:"20px",fontFamily:"Arial, Times New Roman"}}>
                    Why WordPress May Not Be the Best Choice for Long-Term Business Security

                 </li>
                   <li style={{color:'aqua',fontSize:"20px",fontFamily:"Arial, Times New Roman"}}>
                    SEO Services Company in Jalandhar: Your Key to Online Success
                   </li>

            </ul>
        </section>
      
    </div>
  )
}

export default Blogs
