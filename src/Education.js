import React, { useState } from "react";
import "./Education.css";
import ten from "./10th.jpg";
import Projects from "./Project";
import Navbar from "./Navbar";

const Education = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div>
      {/* <Navbar/> */}
    <div className="education-container">
      <h2>Education</h2>
      <div className="education-grid">
        <div className="education-box">
          <h3>10th Grade</h3>
          <p>Score: 80.80%</p>
          <button onClick={() => setSelectedImage("/ten")}>View Marksheet</button>
        </div>
        <div className="education-box">
          <h3>12th Grade</h3>
          <p>Score: 60%</p>
          <button onClick={() => setSelectedImage("/12th-marksheet.jpg")}>View Marksheet</button>
        </div>
        
        <div className="education-box">
          <h3>B.Tech</h3>
          <p>CGPA: 8.34</p>
          <button onClick={() => setSelectedImage("/btech-marksheet.jpg")}>View Marksheet</button>
        </div>
        
        <div className="education-box">
          <h3>Full Stack Development</h3>
          <p>Certified from IT Vedant</p>
          <button onClick={() => setSelectedImage("/itvedant-certificate.jpg")}>View Certificate</button>
        </div>
        
        <div className="education-box">
          <h3>Internship</h3>
          <p>Web Developer at Webakruti</p>
          <button onClick={() => setSelectedImage("/internship-certificate.jpg")}>View Certificate</button>
        </div>
      </div>
      
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Marksheet or Certificate" />
        </div>
      )}
     
    </div>
    <Projects/>
    </div>
  );
};

export default Education;
