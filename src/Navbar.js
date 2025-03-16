import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
import Home from "./Home";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
    <nav className="navbar">
      <div className="logo">Anurag Vaidya</div>
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        &#9776;
      </div>
    </nav>

    {/* <Home /> */}
    </div>
  );
  
};

export default Navbar;
