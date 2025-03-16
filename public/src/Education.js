import React, { useState } from 'react';
import './Education.css'; 
import Projects from './Project';

const Education = () => {
  const educationData = [
    {
      title: "Secondary School Certificate (SSC)",
      school: "Shivaji High School, Chamorshi",
      year: "2018",
      percentage: "80.80%",
      marksheet: "Ten_Marksheet_image.jpg"  
    },
    {
      title: "Higher Secondary Certificate (HSC)",
      school: "Shivaji Junior College, Chamorshi",
      year: "2020",
      percentage: "60%",
      marksheet: "link-to-hsc-marksheet.jpg"  
    },
    {
      title: "Bachelor of Technology (B.Tech)",
      university: "RTMNU",
      college: "Priyadarshini College of Engineering",
      year: "2020-2024",
      cgpa: "8.34",
      marksheet: "link-to-btech-marksheet.jpg"  
    },
  ];

  
  const [visibleMarksheets, setVisibleMarksheets] = useState({});

  const handleViewClick = (index) => {
    setVisibleMarksheets((prevState) => ({
      ...prevState,
      [index]: !prevState[index]  
    }));
  };

  return (
    <>
      <section id="education" className="education-section">
        <div className="education-content">
          <h2>Education</h2>
          <p>Here are the details of my academic background:</p>
          <div className="education-cards">
            {educationData.map((item, index) => (
              <div key={index} className="education-card">
                <h3>{item.title}</h3>
                <p><strong>School/College:</strong> {item.school || item.college}</p>
                <p><strong>Year:</strong> {item.year}</p>
                <p><strong>Percentage/CGPA:</strong> {item.percentage || item.cgpa}</p>
                <button id="btn" onClick={() => handleViewClick(index)}>
                  {visibleMarksheets[index] ? 'Hide Marksheets' : 'View Marksheets'}
                </button>

                
                {visibleMarksheets[index] && item.marksheet && (
                  <div className="marksheet">
                    <img src={item.marksheet} alt={`${item.title} Marksheets`} />
                   
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Projects />
    </>
  );
};

export default Education;
