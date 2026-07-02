import React from "react";
import {
  FaFileAlt,
  FaUsers,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaHandsHelping,
  FaHeart,
} from "react-icons/fa";

function WhyChooseSection() {
  const features = [
    {
      icon: <FaFileAlt />,
      title: "Transparent",
      subtitle: "Reporting",
      color: "sevBlueIcon",
    },
    {
      icon: <FaUsers />,
      title: "Experienced",
      subtitle: "Team",
      color: "sevDarkIcon",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Rural",
      subtitle: "Outreach",
      color: "sevOrangeIcon",
    },
    {
      icon: <FaShieldAlt />,
      title: "Verified",
      subtitle: "Programs",
      color: "sevPurpleIcon",
    },
    {
      icon: <FaHandsHelping />,
      title: "Strong Volunteer",
      subtitle: "Network",
      color: "sevVioletIcon",
    },
    {
      icon: <FaHeart />,
      title: "Real Social",
      subtitle: "Impact",
      color: "sevPinkIcon",
    },
  ];

  return (
    <section className="sevWhySection">
      <div className="sevWhyContainer">
        <h2 className="sevWhyHeading sevEventsHeading">
          Why Choose<span>Us</span>
        </h2>

        <div className="sevWhyGrid">
          {features.map((item, index) => (
            <div className="sevWhyCard" key={index}>
              <div className={`sevWhyIcon ${item.color}`}>
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSection;