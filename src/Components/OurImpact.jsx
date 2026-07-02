import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
function Counter({ end, duration = 2000, suffix = "+" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <h2>
      {count.toLocaleString()}
      {suffix}
    </h2>
  );
}

function OurImpact() {
  return (
    <section className="ngo-impact-section">
      <div className="ngo-features-container">
        <div className="ngo-feature-card">
          <i className="bi bi-bank ngo-feature-icon"></i>
          <div>
            <h4>Registered NGO</h4>
            <p>Legally registered and working pan India</p>
          </div>
        </div>

        <div className="ngo-feature-card">
          <i className="bi bi-shield-check ngo-feature-icon"></i>
          <div>
            <h4>Transparent Operations</h4>
            <p>Complete transparency in operations & finances</p>
          </div>
        </div>

        <div className="ngo-feature-card">
          <i className="bi bi-people-fill ngo-feature-icon"></i>
          <div>
            <h4>Community Driven</h4>
            <p>Driven by community participation & leadership</p>
          </div>
        </div>

        <div className="ngo-feature-card">
          <i className="bi bi-graph-up-arrow ngo-feature-icon"></i>
          <div>
            <h4>Measurable Impact</h4>
            <p>Creating real change with measurable results</p>
          </div>
        </div>
      </div>

      <div className="ngo-stats-container">
        <div className="ngo-stat-card">
          <i className="bi bi-person-standing-dress ngo-stat-icon"></i>
          <Counter end={10000} />
          <p>Women Empowered</p>
        </div>

        <div className="ngo-stat-card">
          <i className="bi bi-people-fill ngo-stat-icon"></i>
          <Counter end={25000} />
          <p>Beneficiaries</p>
        </div>

        <div className="ngo-stat-card">
          <i className="bi bi-house-door-fill ngo-stat-icon"></i>
          <Counter end={500} />
          <p>Villages</p>
        </div>

        <div className="ngo-stat-card">
          <i className="bi bi-heart-pulse-fill ngo-stat-icon"></i>
          <Counter end={100} />
          <p>Volunteers</p>
        </div>
      </div>
    </section>
  );
}

export default OurImpact;