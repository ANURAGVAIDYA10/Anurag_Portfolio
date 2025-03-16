import React, { useState } from "react";
import { Link } from "react-router-dom";
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");

    // Reset form data to empty after submission
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <h2>Contact Me</h2>
        <p>Feel free to reach out to me anytime. Below is my contact information:</p>
        
        {/* Contact Info */}
        <div className="contact-info">
          <p><strong>Name:</strong> Anurag Vaidya</p>
          <p><strong>Phone:</strong> 7620117486</p>
          <p><strong>Email:</strong> <Link to="mailto:anuragvaidya710@gmail.com">anuragvaidya710@gmail.com</Link></p>
        </div>

        <h3>Send a Message</h3>
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="contact-form">
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name}
            onChange={handleChange} 
            required
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email}
            onChange={handleChange} 
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
