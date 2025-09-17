import React from 'react'
import image from "./assests/ic_logo-web (1).svg";
import { NavLink } from 'react-router-dom';
import Slider from './Slider';
const Header = () => {
  return (
    <div className='container-fluid p-5'>
      <nav
        className="navbar navbar-expand-sm navbar-light bg-light"
      >
        <div className="container">
        
          <img src={image} alt=""/>

          
          <button
            className="navbar-toggler d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapsibleNavId"
            aria-controls="collapsibleNavId"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-start" id="collapsibleNavId">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link active" to="/slider" aria-current="page"
                  >About
                  <span className="visually-hidden">(current)</span></NavLink
                >
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/services">Services</NavLink>
              </li>
               <li className="nav-item">
                <NavLink className="nav-link" to="/webhosting">Web Hosting</NavLink>
              </li>
              
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">Contact</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/jobs">Jobs</NavLink>
              </li>
            </ul>
            
          </div>
        </div>
      </nav>
     <div className='container my-3'>
      <button type='button' className='btn btn-primary'>Enable DarkMode</button>
     </div>
      
      
    </div>
  )
}

export default Header
