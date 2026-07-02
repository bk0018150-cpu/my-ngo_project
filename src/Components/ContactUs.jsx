import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaPen,
  FaCommentDots,
} from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      alert("Please fill all required fields.");
      return;
    }

    console.log("Submitted Data:", formData);

    setSuccess("Thank you! Your message has been sent successfully.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSuccess("");
    }, 4000);
  };

  return (
    <section className="contact-section">
      <div className="contact-header">
        <h2 className="sevWhyHeading sevEventsHeading">
          Contact <span>Us</span>
        </h2>

        <form onSubmit={handleSubmit} className="contact-form">
          <h2>Send Us a Message</h2>
          <p>We'll get back to you within 24 hours.</p>

          <div className="form-row">
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <FaPhone className="input-icon" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaPen className="input-icon" />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group textarea-group">
            <FaCommentDots className="input-icon textarea-icon" />
            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit">Send Message →</button>

          {success && <p className="success">{success}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactUs;