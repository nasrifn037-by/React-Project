import React from "react";
import { Link } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>
          <i className="fa-solid fa-laptop-code" style={{ color: "blue" }}></i>
          <span>M.D </span>
          <span>N</span>
          <span className="text-primary">asrif </span>
          <span>Ansari</span>
        </h1>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/Course">Course</Link></li>
        <li><Link to="/Contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;