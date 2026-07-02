import React, { useState } from "react";
import qrCode from "../assets/qrCode.png";

function Donate() {
  const [form, setForm] = useState({
    donationType: "once",
    amount: "",
    name: "",
    mobile: "",
    email: "",
    city: "",
    address: "",
    pan: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Thank you ${form.name} for donating ₹${form.amount}`);
  };

  const selectAmount = (amount) => {
    setForm({
      ...form,
      amount,
    });
  };

  return (
    <section className="ngo-donate-section">
      <div className="ngo-donate-container">
        {/* Left Side */}

        <div className="ngo-donate-left">
          <img src={qrCode} alt="Donation QR" className="ngo-donate-qr" />

          <h2>Scan & Donate ❤️</h2>

          <p>
            <p>
              <p>
  Your support is more than just a donation—it is an investment in a better future. Every contribution helps us provide quality education to children, healthcare services to families, skill development opportunities for youth, women empowerment programs, environmental protection initiatives, and emergency assistance for vulnerable communities. Together, we can inspire hope, transform lives, and build a society where everyone has the opportunity to thrive with dignity and confidence.
</p>
            </p>
           <p>
  Every contribution, big or small, helps us create a meaningful impact in the lives of underprivileged communities. Your generous donation supports quality education for children, healthcare services for families, women empowerment initiatives, skill development programs, environmental conservation, and emergency relief efforts. Together, we can build stronger communities, bring hope to those in need, and create a brighter, more sustainable future for everyone.
</p>
          </p>

          <h4>UPI ID</h4>

          <p className="upi-id">ngohelp@upi</p>

          <div className="ngo-donate-methods">
            <span>GPay</span>
            <span>PhonePe</span>
            <span>Paytm</span>
            <span>BHIM</span>
          </div>

          <p className="tax-note">
            Donations are eligible for 80G Tax Benefits.
          </p>
        </div>

        {/* Right Side */}

        <div className="ngo-donate-right">
          <form className="ngo-donate-form" onSubmit={handleSubmit}>
            <h2 className="donate-title">❤️ Donate Now</h2>

            <p className="donate-subtitle">Select Donation Type</p>

            <div className="donation-type">
              <button
                type="button"
                className={form.donationType === "once" ? "active" : ""}
                onClick={() =>
                  setForm({
                    ...form,
                    donationType: "once",
                  })
                }
              >
                Give Once
              </button>

              <button
                type="button"
                className={form.donationType === "monthly" ? "active" : ""}
                onClick={() =>
                  setForm({
                    ...form,
                    donationType: "monthly",
                  })
                }
              >
                Give Monthly
              </button>
            </div>

            <div className="donation-amounts">
              <button type="button" onClick={() => selectAmount(2000)}>
                ₹2,000
              </button>

              <button type="button" onClick={() => selectAmount(3000)}>
                ₹3,000
              </button>

              <button type="button" onClick={() => selectAmount(5000)}>
                ₹5,000
              </button>

              <button type="button" onClick={() => selectAmount(10000)}>
                ₹10,000
              </button>
            </div>

            <input
              type="number"
              name="amount"
              placeholder="Other Amount"
              value={form.amount}
              onChange={handleChange}
            />

            <input
              type="text"
              name="name"
              placeholder="Full Name *"
              value={form.name}
              onChange={handleChange}
              required
            />

            <div className="two-column">
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number *"
                value={form.mobile}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="two-column">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <input
              type="text"
              name="pan"
              placeholder="PAN Number (Optional - for 80G Tax Benefit)"
              value={form.pan}
              onChange={handleChange}
            />

            <textarea
              rows="4"
              name="message"
              placeholder="Remark"
              value={form.message}
              onChange={handleChange}
            />

            <button type="submit" className="donate-btn">
              Donate Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Donate;
