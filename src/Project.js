import React from "react";
import "./Project.css";
import Contact from "./Contact";
import Navbar from "./Navbar";

const Projects = () => {
  const projects = [
    { name: "Bookstore", description: "An online platform to buy and sell books." },
    { name: "Job Portal", description: "A web application for job seekers and recruiters." },
    { name: "Hotel Management", description: "A system to manage hotel bookings and services." },
  ];

  return (
    <div>
      {/* <Navbar/> */}
    <div className="projects-container">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-box">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
    <Contact/>
    </div>
  );
};

export default Projects;
