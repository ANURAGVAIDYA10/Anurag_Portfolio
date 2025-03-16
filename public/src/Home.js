// src/components/Home.js
import React from "react";
import "./Home.css"; // Import the Home-specific styles
import profile from'./anurag_Bleaser_img-removebg-preview.png';
import Education from "./Education";
import { Route,Router, Routes } from "react-router-dom";
import Projects from "./Project";
import Contact from "./Contact";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <section id="home">
      <div className="home-content">
        <div className="home-text">
          <h1>Welcome to My Portfolio</h1>
          <p>
            Hello, I'm Anurag , a passionate web developer with a love for creating amazing digital experiences. 
            Explore my journey, projects, and get in touch!
          </p>
        </div>
        <div className="home-image">
          <img 
            src={profile} 
            alt="my-Profile" 
            className="profile-image"
          />
        </div>
        </div>
        <div>

<div id='child1' className='child'></div>
<div id='child2' className='child'></div>
<div id='child3' className='child'></div>
<div id='child4' className='child'></div>
<div id='child5' className='child'></div>
<div id='child6' className='child'></div>
    </div>
    </section>
    <Education/>
    {/* <Routes>
    <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
       </Routes> */}
       <li><Link to={'/education'}>Education</Link></li>
    </>
  );
};

export default Home;
