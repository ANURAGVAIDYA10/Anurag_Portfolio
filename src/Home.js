import React from "react";
import "./Home.css";
import myImage from "./anurag_img.png"; 
import Education from "./Education";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <div>
      {/* <Navbar/> */}
    <div className="home-container">
      <header className="hero-section">
        <img src={myImage} alt="Anurag Vaidya" className="profile-image" />
        <h1>Hi, I'm Anurag Vaidya</h1>
        <p>Certified Full Stack Developer | Frontend & Backend Expert</p>
      </header>
      
      <section className="about-section">
        <p>
          I'm a passionate full-stack developer with expertise in building scalable and efficient web applications. 
          I specialize in modern frontend frameworks and robust backend technologies.
        </p>
      </section>
      <div id='child1' className='child'></div>
<div id='child2' className='child'></div>
<div id='child3' className='child'></div>
<div id='child4' className='child'></div>
<div id='child5' className='child'></div>
<div id='child6' className='child'></div>
    </div>
    <Education />
    </div>
  );
 
};

export default Home;
