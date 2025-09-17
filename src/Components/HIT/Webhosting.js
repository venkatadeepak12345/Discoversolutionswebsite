import React from 'react';
import courseimg from "./assests/web-hosting-price-.jpg";
import banimg from "./assests/ds-web-hosting-services.jpg";
import { NavLink, Outlet } from 'react-router-dom';

const Webhosting = () => {
  return (
    <div className="container p-5">
      
      {/* Title */}
      <h1 className="text-center fw-bold fst-italic">
        <a 
          href="https://discoverofsolutions.com/" 
          className="text-decoration-none text-dark"
        >
          Discover of Solutions
        </a>
      </h1>

      {/* Navbar */}
     <nav className="navbar navbar-expand-sm navbar-light bg-light shadow-sm rounded my-3">
  <div className="container">
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#collapsibleNavId"
      aria-controls="collapsibleNavId"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="collapsibleNavId">
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          {/* ✅ relative path (index of /webhosting) */}
          <NavLink className="nav-link" to="">Home</NavLink>
        </li>
        <li className="nav-item">
          {/* ✅ becomes /webhosting/blogs */}
          <NavLink className="nav-link" to="blogs">Blogs</NavLink>
        </li>
        <li className="nav-item">
          {/* ✅ becomes /webhosting/webdesigning */}
          <NavLink className="nav-link" to="webdesigning">Website Designing</NavLink>
        </li>
        <li className="nav-item">
          {/* ✅ becomes /webhosting/websitedevelop */}
          <NavLink className="nav-link" to="websitedevelop">Website Development</NavLink>
        </li>
        <li className="nav-item">
          {/* ✅ becomes /webhosting/softwaredevelopment */}
          <NavLink className="nav-link" to="softwaredevelopment">Software Development</NavLink>
        </li>
        <li className="nav-item">
          {/* This one stays absolute since it's not under /webhosting */}
          <NavLink className="nav-link" to="/contact">Contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
  
</nav>
<Outlet/>



    </div>
  )
}
export default Webhosting
