import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Slider from './Slider'
import Services from './Services'
import Webhosting from './Webhosting'
import Contact from './Contact'
import Jobs from './Jobs'
import Blogs from './Blogs'
import Webdesigning from './Webdesigning'
import WebsiteDevelop from './WebsiteDevelop'
import Softwaredevelopment from './Softwaredevelopment'


const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/slider'
         element={<Slider/>}/>
        <Route path='/services' element={<Services/>}/>

        {/* Webhosting + its child pages */}
        <Route path='/webhosting' element={<Webhosting/>}>
          <Route index element={<Slider/>} />
         
          
        </Route>

        {/* Blogs is outside webhosting (independent page) */}
        <Route path='/webhosting/blogs' element={<Blogs/>}/>
        <Route path='webhosting/webdesigning' element={<Webdesigning/>}/>
        <Route path='webhosting/websitedevelop' element={<WebsiteDevelop/>}/>
        <Route path='webhosting/softwaredevelopment' element={<Softwaredevelopment/>}/>
        <Route path='webhosting/contact' element={<Contact/>}/>

        <Route path='/contact' element={<Contact/>}/>
        <Route path='/jobs' element={<Jobs/>}/>
      </Routes>
    </div>
  )
}

export default Routing
