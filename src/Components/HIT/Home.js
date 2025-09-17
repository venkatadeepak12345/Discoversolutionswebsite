import React from 'react'
import courseimg from "./assests/web-hosting-price-.jpg";
import banimg from "./assests/ds-web-hosting-services.jpg";

const Home = () => {
  return (
    <div className='container p-5'>
        {/* Hero Section */}
      <header className="text-center my-4">
        <h2>Web Hosting Made Simple: Affordable Solutions</h2>
        <h3>for Your Online Presence</h3>
      </header>

      {/* Image Section */}
      <div className="row mb-5">
        <div className="col-12 col-lg-6 text-center">
          <img src={courseimg} alt="Hosting Plans" className="img-fluid rounded shadow" />
        </div>
      </div>

      {/* Welcome Section */}
      <div className="row mb-5">
        <div className="col-12 col-lg-6 p-4">
          <h2 className="text-secondary">
            Welcome to Discover of Solutions – Your Gateway to Online Success!
          </h2>
        </div>
      </div>

      {/* Hosting Info */}
      <section>
        <h2>Shared Hosting – At its Simplest Best</h2>
        <p>
          Get your business online in an affordable way with our Web Hosting services.
          Whether you’re starting with a basic website or running a complex ecommerce
          platform, we’ve got you covered. Our hosting plans are power-packed with
          features, versatile in applications, and start at just Rs. 125.00 per month.
          Plus, we offer a money-back guarantee within 30 days if you’re not satisfied.
        </p>

        <h2 className="mt-4">Just what you need for a Basic Web Presence</h2>
        <p>
          Our Web Hosting plans are perfect for establishing your web presence. Whether
          you’re showcasing your portfolio, launching a blog, or setting up a small
          business website, our hosting provides everything you need to get started.
        </p>
      </section>

      {/* Feature Section */}
      <div className="row align-items-center my-5">
        <div className="col-12 col-lg-6 mb-4">
          <h2>⚡ Lightning Fast Website</h2>
          <p>
            Experience lightning-fast website performance with our web application
            accelerator powered by Varnish Cache. This ensures that your website delivers
            maximum speed and responsiveness at all times, enhancing user experience and
            search engine rankings.
          </p>
          <button className="btn btn-outline-primary rounded-pill px-4">
            View All
          </button>
        </div>
        <div className="col-12 col-lg-6">
          <img src={banimg} alt="Hosting Banner" className="img-fluid rounded shadow"/>
        </div>
      </div>
      {/*Section*/}
      <section>
        <h1>Email Included</h1>
        <p>
            Stay connected with your audience using our advanced email management features in cPanel. Manage your emails, mailing lists, and more without any hassle, all included with your hosting package.


        </p>
        <h1 className='mt-4 pt-5'>
            cPanel for Management
        </h1>
        <p>
            Take full control of your hosting environment with cPanel, an intuitive and powerful control panel available on all our plans. Manage your website, domains, emails, and other aspects of your hosting package with ease, thanks to cPanel’s user-friendly interface.


        </p>
        <h1 className='mt-4 pt-5'>Install Applications with Ease</h1>
        <p>
            Need to add a shopping cart, photo gallery, blog, or any other module to your website? With our hosting, you can install these applications with just one click, thanks to our library of 50+ plugins powered by Softaculous.
        </p>
        <h1 className='mt-4 pt-5'>Select Your Plan</h1>
        <p>
            Choose the hosting plan that best suits your needs and preferences. Whether you’re targeting visitors from the US, India, or anywhere else in the world, we have options available to accommodate your requirements.
        </p>
        <button className='btn btn-outline-success rounded-pill px-4 text-center'>View Plans</button>
        <h1 className='mt-4 pt-6'>US (Texas) IN</h1>
        <p>Our US (Texas) data center is best suited for visitors from the US and all over the world, ensuring optimal performance and reliability for your website.</p>
        <p className='mt-4'>
            Take the first step towards online success with Discover of Solutions Web Hosting.
            <a href="https://mydiscover.supersite2.myorderbox.com/web-hosting/index.php" style={{textDecoration:"none",color:"green"}}>View Plans</a>
            and get started today!
        </p>
      </section>
    </div>
  )
}

export default Home