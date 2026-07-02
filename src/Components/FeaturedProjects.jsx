import womenImg from '../assets/women-empowerment.jpg'
import educationImg from '../assets/education.jpg'
import healthImg from '../assets/healthcare.jpg'
import {
  FaUsers,
  FaSchool,
  FaHeartbeat,
  FaArrowRight,
} from "react-icons/fa";

function FeaturedProjects() {
  const projects = [
    {
      image: womenImg,
      title: "Women Self Help Groups",
      desc:
        "Empowering women through self-help groups, financial literacy and livelihood opportunities.",
      stat1: "2500+ Women Benefited",
      stat2: "120+ Groups Formed",
      btnColor: "#2563eb",
      icon: <FaUsers />,
    },
    {
      image: educationImg,
      title: "Village Education Initiative",
      desc:
        "Providing quality education and learning and Technical Skills resources to children in rural areas.",
      stat1: "5000+ Children Benefited",
      stat2: "50+ Schools Supported",
      btnColor: "#2563eb",
      icon: <FaSchool />,
    },
    {
      image: healthImg,
      title: "Health Awareness Campaign",
      desc:
        "Organizing health camps and awareness programs for a healthier community.",
      stat1: "8000+ People Benefited",
      stat2: "100+ Health Camps",
      btnColor: "#2563eb",
      icon: <FaHeartbeat />,
    },
  ];

  return (
    <section className="ngo-project-section">
      <h2 className="sev-board-heading sevEventsHeading" >
          Our<span>Projects</span>
        </h2>

      <div className="ngo-project-grid">
        {projects.map((project, index) => (
          <div className="ngo-project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="ngo-project-image"
            />

            <div className="ngo-project-content">
              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <div className="ngo-project-footer">
                <div className="ngo-project-stats">
                  <span>{project.icon}</span>
                  <small>{project.stat1}</small>
                </div>

                <div className="ngo-project-stats">
                  <span>{project.icon}</span>
                  <small>{project.stat2}</small>
                </div>

                <button
                  className="ngo-project-btn"
                  style={{
                    backgroundColor: project.btnColor,
                  }}
                >
                  Read More <FaArrowRight />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProjects;