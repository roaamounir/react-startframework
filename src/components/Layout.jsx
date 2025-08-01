// import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar"; 

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaDribbble,
} from "react-icons/fa";

function Layout() {
  return (
    <div className="layout">
      {/*  Navbar */}
      <Navbar />

      {/*  Page Content */}
      <div className="content">
        <Outlet />
      </div>

      {/*  Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            {/* Location */}
            <div className="footer-column">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            {/* Social */}
            <div className="footer-column">
              <h3>AROUND THE WEB</h3>
              <div className="social-icons">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
                <a href="#"><FaDribbble /></a>
              </div>
            </div>

            {/* About */}
            <div className="footer-column">
              <h3>ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © Your Website 2021</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
