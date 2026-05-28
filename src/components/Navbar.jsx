import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>Medicare Hub</h1>
      <div className="nav-links">
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/patient-dashboard">Patient Dashboard</Link>
        <Link to="/doctor-dashboard">Doctor Dashboard</Link>
      </div>
    </nav>
  );
};

export default Navbar;
