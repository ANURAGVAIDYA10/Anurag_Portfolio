import React from "react";
import "./About.css";
import Navbar from "./Navbar";

const About = () => {
  return (
    <div>
      {/* <Navbar /> */}
    <div className="about-container">
      <h2>About Me</h2>
      <p>
        Hi, I'm <strong>Anurag Vipin Vaidya</strong>, a passionate Full-Stack Java Developer.
        I specialize in building robust and scalable web applications. With expertise in
        <strong> HTML, CSS, JavaScript, Java, C, C++, React.js, Bootstrap, React Bootstrap, Material UI,</strong>
        and more, I enjoy crafting seamless user experiences.
      </p>
      <p>
        I am a <strong>Certified Java Developer</strong> from IT Vedant and have interned as a
        Web Developer at Webakruti. My experience includes developing dynamic websites,
        optimizing front-end designs, and working with various frameworks to deliver high-quality solutions.
      </p>
      <p>
        Beyond coding, I love playing <strong>cricket, chess, and football</strong>. I'm always eager to
        explore new technologies and stay updated with industry trends.
      </p>
    </div>
    </div>
  );
};

export default About;
