// src/components/Projects.js
import React from "react";
import './Projects.css';
import Contact from "./Contact";

const Projects = () => {
  const educationData = [
    {
      title: "BookHub"
      
    },
    {
      title: "Amazon Clone"
      
    },
    {
      title: "E-Navigation"
     
    },
    {
      title: "Weight On Other Planets"
     
    },
    {
      title: "Hotel"
     
    },
    {
      title: "DDA[Department Informer]"
     
    },

  ];


  return (
    <>
    <section id="project" className="Project-section">
    <div className="project-content">
      <h2>Projects</h2>
      <p>Here are the details of my Projects:</p>
      <div className="project-cards">
        {educationData.map((item, index) => (
          <div key={index} className="education-card">
            <h3>{item.title}</h3>
            <button id="btn1">view </button>
          </div>
        ))}
      </div>
    </div>
  </section>
  <Contact/>
  </>
  );

};

export default Projects;
