import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Home"; 
import Education from "./Education";
import Contact from "./Contact";
import Navbar from "./NavBar";
import Projects from "./Project"; 
import "./App.css";

const App = () => {
  return (
    <Router>
      
      <Navbar />

      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
