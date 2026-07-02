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
const Header = () => {
  return (
    <header className="sfHeader-main">

      <div className="sfHeader-container">

        {/* Logo */}
        <div className="sfHeader-logoSection">
          
        </div>
          <div className="sfHeader-contactSection">

          <a
            href="mailto:sevafoundation@gmail.com"
            className="sfHeader-contactLink"
          >
            sevafoundation@gmail.com
          </a>

          <a
            href="tel:+919988776655"
            className="sfHeader-contactLink"
          >
            +91 9988776655
          </a>

        </div>

        {/* Foundation Name */}
        <div className="sfHeader-titleSection">

          <h1 className="sfHeader-title">
            <span className="sfHeader-seva">SEVA</span>{" "}
            <span className="sfHeader-foundation">FOUNDATION</span>
          </h1>

        </div>
        <div className="sf-social-icons ">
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

        {/* Contact */}
      

      </div>

    </header>
  );
};

export default Header;