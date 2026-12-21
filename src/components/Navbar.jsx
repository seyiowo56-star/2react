import { Navbar as BootstrapNavbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="header d-flex flex-row">

      <div className="header_content d-flex flex-row align-items-center">

        <div className="logo_container">
          <div className="logo">
            <img
              src="../../img/img/logo.png"
                alt="IBTECH Computer Training Logo"
              style={{ width: "250px" }} 
            />
          </div>
        </div>

        <nav className="main_nav_container">
          <div className="main_nav">
            <ul className="main_nav_list">

              <li className="main_nav_item">
                <a href="#home">Home</a>
              </li>

              <li className="main_nav_item">
                <a href="#about">About Us</a>
              </li>

              <li className="main_nav_item">
                <a href="news.html">News</a>
              </li>

              <li className="main_nav_item">
                <a href="#courses">Courses</a>
              </li>

              <li className="main_nav_item">
                <a href="#location">Location</a>
              </li>

              <li className="main_nav_item">
                <a href="#contact">Contact</a>
              </li>

            </ul>
          </div>
        </nav>

      </div>

      <div className="header_side d-flex flex-row justify-content-center align-items-center">
        <p style={{ color: "white" }}>
          +2349138185299 <br /> +2348030749709
        </p>
      </div>

      <div className="hamburger_container">
        <i className="fas fa-bars trans_200"></i>
      </div>

    </header>
  );
}