import React from "react";
import "./Contact.css";
import About from "./About";
import Navbar from "./Navbar";

const Contact = () => {
  return (
    <div>
      {/* <Navbar /> */}
    <div className="contact-container">
      <h2>Contact Me</h2>
      <div className="contact-info">
        <div className="contact-box">
          <h3>Email</h3>
          <p>[anuragvaidya710@gmail.com]</p>
        </div>
        <div className="contact-box">
          <h3>Phone</h3>
          <p>[7620117486]</p>
        </div>
        <div className="contact-box">
          <h3>LinkedIn</h3>
        <p>Anurag Vaidya</p>
        </div>
        <div className="contact-box">
          <h3>GitHub</h3>
          <p>ANURAGVAIDYA10</p>
        </div>
      </div>
    </div>
    <About/> 
    </div>
  );
};

export default Contact;
