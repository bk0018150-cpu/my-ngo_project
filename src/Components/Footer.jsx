import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";

import logo from "../assets/logo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="sf-footer">
      <div className="sf-footer-wave"></div>

      <div className="sf-footer-container">
        {/* Logo & About */}
        <div className="sf-footer-box">
          <img
            src={logo}
            alt="Seva Foundation Logo"
            className="sf-footer-logo"
          />

          <h2 className="sf-logo">
            Seva <span>Foundation</span>
          </h2>

          <p className="sf-desc">
            Together we can create a better tomorrow. Join us in supporting
            education, healthcare, women empowerment, and community development.
          </p>

          <div className="sf-social-icons">
            <a href="/">
              <FaFacebookF />
            </a>

            <a href="/">
              <FaInstagram />
            </a>

            <a href="/">
              <FaTwitter />
            </a>

            <a href="/">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="sf-footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/">About</a>
            </li>
            <li>
              <a href="/">Volunteer</a>
            </li>
            <li>
              <a href="/">Donate</a>
            </li>
            <li>
              <a href="/">Contact</a>
            </li>
          </ul>
        </div>

        {/* Our Projects */}
        <div className="sf-footer-box">
          <h3>Our Projects</h3>

          <ul>
            <li>
              <a href="/">Women Empowerment</a>
            </li>
            <li>
              <a href="/">Child Education</a>
            </li>
            <li>
              <a href="/">Healthcare Camps</a>
            </li>
            <li>
              <a href="/">Skill Development</a>
            </li>
            <li>
              <a href="/">Rural Development</a>
            </li>
            <li>
              <a href="/">Environmental Awareness</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="sf-footer-box">
          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt className="sf-icon" />
            Mumbai, Maharashtra
          </p>

          <p>
            <FaPhoneAlt className="sf-icon" />
            +91 98765 43210
          </p>

          <p>
            <FaEnvelope className="sf-icon" />
            info@sevafoundation.org
          </p>
        </div>
      </div>

      <div className="sf-footer-bottom">
        <p>
          All Rights Copyright © {year} Reserved By{" "}
          <strong className="text-danger">Seva Foundation</strong>| Design And
          Developed By Team <span className="text-danger">Axsems Software</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
