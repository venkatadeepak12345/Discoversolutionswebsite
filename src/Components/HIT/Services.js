import React from 'react'
import { 
  FaChartLine, FaShieldAlt, FaTags, 
  FaSearch, FaPlug, FaUserCog, FaDatabase 
} from "react-icons/fa";
import { MdDeveloperBoard } from "react-icons/md";
import { CgWebsite } from "react-icons/cg";

const Services = () => {
  return (
    <div className='container-fluid p-5'>
        <h1 style={{color:"blue",textAlign:"center",padding:"5px"}}>OUR SERVICES</h1>
        <p style={{textAlign:"center"}}>We transform your website into a dynamic, interactive platform that serves</p>
          <p style={{textAlign:"center"}}>as your most effective salesperson. Here’s how we can help:</p>
          



  
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <CgWebsite />
            </div>
            <h5 className="fw-bold">WebSite Designing</h5>
            <p className="text-muted">
            Elevate your online presence with captivating and user-friendly <a href="https://www.discoverofsolutions.com/blog/website-development-services">Website Designing</a> that enhance brand perception and user experienc
            </p>
          </div>
        </div>
         
         <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <MdDeveloperBoard />
            </div>
            <h5 className="fw-bold">WebSite Development</h5>
            <p className="text-muted">
            Transform your website ideas into reality with expert <a href='https://www.discoverofsolutions.com/blog/website-development-services/'>development services,</a>  ensuring seamless functionality and optimal performance across all device
            </p>
          </div>
        </div>

         <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaDatabase />
            </div>
            <h5 className="fw-bold">Database Manegment Software</h5>
            <p className="text-muted">
             Efficiently organize and manage your business data with intuitive database management <a href="https://www.discoverofsolutions.com/blog/software-development/">software ,</a> empowering better decision-making and streamlined operations.
            </p>
          </div>
        </div>
        {/* Business Consultancy */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaChartLine />
            </div>
            <h5 className="fw-bold">Business consultancy</h5>
            <p className="text-muted">
              Gain strategic insights and expert guidance to drive business growth, optimize processes, 
              and stay ahead of the competition.
            </p>
          </div>
        </div>

        {/* Security */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaShieldAlt />
            </div>
            <h5 className="fw-bold">Security</h5>
            <p className="text-muted">
              Safeguard your digital assets and sensitive information with robust security solutions, 
              protecting against cyber threats and ensuring compliance with industry regulations.
            </p>
          </div>
        </div>

        {/* Marketing */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaTags />
            </div>
            <h5 className="fw-bold">Marketing</h5>
            <p className="text-muted">
              Maximize your online reach and engagement with tailored marketing strategies, leveraging 
              the latest trends and platforms to amplify your brand presence and drive conversions.
            </p>
          </div>
        </div>

        {/* SEO */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaSearch />
            </div>
            <h5 className="fw-bold">SEO</h5>
            <p className="text-muted">
              Enhance your website's visibility and attract more organic traffic with effective SEO optimization 
              techniques, improving search engine rankings and increasing online visibility.
            </p>
          </div>
        </div>

        {/* API Integration */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaPlug />
            </div>
            <h5 className="fw-bold">API Integration</h5>
            <p className="text-muted">
              Seamlessly integrate your software applications and systems to optimize workflow efficiency and 
              enhance data accessibility and functionality.
            </p>
          </div>
        </div>

        {/* Managed Services */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <div className="mb-3 fs-2 text-primary">
              <FaUserCog />
            </div>
            <h5 className="fw-bold">Managed Services</h5>
            <p className="text-muted">
              Focus on your core business activities while entrusting your IT infrastructure and support to 
              experienced professionals, ensuring reliability, security, and scalability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;


      

     