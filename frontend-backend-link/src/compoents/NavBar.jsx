import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css"; // Import your new styles here

function NavBar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/update">Update</Link></li>
        <li><Link to="/delete">Delete</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;
