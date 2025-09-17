import React from 'react'
import Services from './Services'
import Contact from './Contact'
import Jobs from './Jobs'

import Blogs from './Blogs'
import Webdesigning from './Webdesigning'
import WebsiteDevelop from './WebsiteDevelop'
import Softwaredevelopment from './Softwaredevelopment'


const Slider = () => {
  return (
    <div className='container-fluid p-5'>
        <div className='row'>
            <div className='col-12 col-lg-6 mb-3'>
                <h1 style={{fontFamily:"Arial, Times New Roman"}}>WANT TO <span style={{color:"blue"}}>DESIGN</span> Or</h1>
                <h1 style={{fontFamily:"Arial, Times New Roman"}}><span style={{color:"orange"}}>Develop</span> Your <span style={{color:"blue"}}>Web</span></h1>
                <h1 style={{fontFamily:"Arial, Times New Roman"}}><span style={{color:"blue"}}>Project</span></h1>
                <h4 style={{color:"Arial, Times New Roman",fontFamily:"cursive"}}>Our expert team offers a wide range of website design and development services tailored to meet your business needs, driving higher results and growth.</h4>

            </div>
        </div>
        <Services/>
        <Blogs/>
        <Webdesigning/>
        <WebsiteDevelop/>
        <Softwaredevelopment/>
        <Contact/>
        <Jobs/>
        
    </div>
  )
}

export default Slider