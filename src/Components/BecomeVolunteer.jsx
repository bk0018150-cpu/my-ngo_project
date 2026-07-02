import React, { useState } from "react";

const BecomeVolunteer = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <section className="sf-volunteer-section">
        <div className="sf-volunteer-container">

          <div className="sf-volunteer-content">
            <h1>Become a Volunteer</h1>

            <p>
              Join Seva Foundation and become a part of a passionate community
              dedicated to creating positive change. Together, we can make a
              meaningful impact in education, healthcare, environmental
              protection, and community development.
            </p>

            <button
              className="sf-join-btn"
              onClick={() => setShowForm(true)}
            >
              Join as a Volunteer
            </button>
          </div>

          <div className="sf-volunteer-image">
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=900"
              alt="Volunteer"
            />
          </div>
        </div>
      </section>

      {showForm && (
        <div
          className="sf-modal-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="sf-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="sf-close-btn"
              onClick={() => setShowForm(false)}
            >
              &times;
            </span>

            <h2 className="">Volunteer Registration</h2>

            <form className="sf-volunteer-form">

              <input
                type="text"
                placeholder="Full Name"
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                required
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                required
              />

              <input
                type="text"
                placeholder="City"
                required
              />

              <select required>
                <option value="">Choose Interest</option>
                <option>Education</option>
                <option>Healthcare</option>
                <option>Environment</option>
                <option>Women Empowerment</option>
                <option>Food Distribution</option>
              </select>

              <textarea
                rows="4"
                placeholder="Why do you want to volunteer?"
              ></textarea>

              <button type="submit">
                Submit Application
              </button>

            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default BecomeVolunteer;