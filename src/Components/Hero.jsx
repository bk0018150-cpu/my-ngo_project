import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHandHoldingHeart,
  FaUsers,
  FaHome,
  FaHeart,
} from "react-icons/fa";

import hero1 from "../assets/a1.jpg";
import hero2 from "../assets/a2.jpg";
import hero3 from "../assets/a3.jpeg";

const images = [hero1, hero2, hero3];

const Hero = () => {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="sevHeroSection"
      style={{
        backgroundImage: `url(${images[currentImage]})`,
      }}
    >
      <div className="sevHeroOverlay"></div>

      <div className="sevHeroContainer">
        {/* Left Content */}
        <div className="sevHeroContent">
          <span className="sevHeroTag">
            Empowering Women, Building Better Tomorrow
          </span>

          <h1 className="sevHeroTitle">
            Empowering Women <br />
            Transforming Communities
          </h1>

          <p className="sevHeroDescription">
            Building a stronger future through education, healthcare,
            skill development and social empowerment.
          </p>

          <div className="sevHeroButtons">
            <button
              className="sevDonateBtn"
              onClick={() => navigate("/donate")}
            >
              Donate Now
            </button>

            <button
              className="sevVolunteerBtn"
              onClick={() => navigate("/volunteer")}
            >
              Become Volunteer
            </button>

            <button
              className="sevJoinBtn"
              onClick={() => navigate("/login")}
            >
              Join Mentor Hub
            </button>
          </div>
        </div>

        {/* Right Stats Card */}
        <div className="sevStatsCard">
          <div className="sevStatItem">
            <FaHandHoldingHeart className="sevPink" />
            <div>
              <h3>10,000+</h3>
              <p>Women Supported</p>
            </div>
          </div>

          <div className="sevStatItem">
            <FaUsers className="sevGreen" />
            <div>
              <h3>25,000+</h3>
              <p>Beneficiaries</p>
            </div>
          </div>

          <div className="sevStatItem">
            <FaHome className="sevOrange" />
            <div>
              <h3>500+</h3>
              <p>Villages Covered</p>
            </div>
          </div>

          <div className="sevStatItem">
            <FaHeart className="sevBlue" />
            <div>
              <h3>100+</h3>
              <p>Active Volunteers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Dots */}
      <div className="sliderDots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${currentImage === index ? "active" : ""}`}
            onClick={() => setCurrentImage(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Hero;