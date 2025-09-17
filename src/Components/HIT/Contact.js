import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Form Submitted Successfully!");
    setFormData({
      firstName: "",
      lastName: "",
      mobile: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="container p-5">
      <h1 className="text-center font-serif text-2xl">
        Get in touch and build your idea today
      </h1>
      <h5 className="text-center text-blue-600 mt-2">
        Interested in growing your business, fast? Find out how we can help.
        <br />
        We are always available and delighted to help you.
      </h5>

      {/* Contact Form */}
      <div className="min-h-screen flex items-center justify-center bg-gray-100 mt-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-lg p-8 w-full max-w-3xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="firstName">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="border rounded-md p-3 w-full form-control"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="border rounded-md p-3 w-full form-control"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="mobile">
                Mobile
              </label>
              <input
                id="mobile"
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="border rounded-md p-3 w-full form-control"
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-md p-3 w-full form-control"
                required
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-1" htmlFor="subject">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="border rounded-md p-3 w-full form-control"
              required
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-1" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="border rounded-md p-3 w-full form-control"
              minLength={10}
              required
            ></textarea>
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-lg shadow hover:bg-blue-800 transition"
            >
              SUBMIT ✓
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;

