// import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="sev-board-heading sevEventsHeading" >
          About<span>Foundation</span>
        </h2>

        <p className="para">
          Seva Foundation is a non-profit organization committed to improving
          lives and building stronger communities through compassion, service,
          and social responsibility. We work to support underprivileged
          individuals by promoting education, healthcare, environmental
          sustainability, and community welfare programs.
        </p>

        <p className="para">
          Our mission is to empower people with opportunities, resources, and
          support that help them lead a better life. Through the dedication of
          our volunteers and supporters, we strive to create a positive and
          lasting impact on society.
        </p>

        <div className="about-cards">
          <div className="card">
            <h3>🎓 Education</h3>
            <p>
              Supporting quality education and skill development for children
              and youth.
            </p>
          </div>

          <div className="card">
            <h3>❤️ Healthcare</h3>
            <p>
              Promoting health awareness and providing support for medical
              needs.
            </p>
          </div>

          <div className="card">
            <h3>🌱 Environment</h3>
            <p>
              Encouraging environmental protection through awareness and green
              initiatives.
            </p>
          </div>

          <div className="card">
            <h3>🤝 Community Support</h3>
            <p>
              Helping families and communities through social welfare programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;