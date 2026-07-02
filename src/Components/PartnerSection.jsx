import React from "react";
import tata from '../assets/Tata_Group.svg'
import ongc from '../assets/ONGC_Logo.png'
import reliance from '../assets/Reliance_Foundation_Logo.svg'
import niit from '../assets/NIIT_logo.svg'
const partners = [
  {
    id: 1,
    name: "TATA",
    logo: tata,
  },
  {
    id: 2,
    name: "Reliance Foundation",
    logo: reliance,
  },
  {
    id: 3,
    name: "ONGC",
    logo: ongc,
  },
  {
    id: 4,
    name: "NIIT Foundation",
    logo: niit,
  },
  {
    id: 5,
    name: "HDFC Parivartan",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg",
  },
  {
    id: 6,
    name: "Infosys Foundation",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
];
function PartnersSection() {
  return (
    <section className="sf-partners-section">
      <div className="sf-partners-container">
        <h2 className="sev-board-heading sevEventsHeading" >
          Our Partners<span> & Supporters</span>
        </h2>

        <p className="sf-partners-subtitle">
          Together with our partners, we are creating opportunities,
          empowering communities, and transforming lives.
        </p>

        <div className="sf-slider">
          <div className="sf-slider-track">
            {[...partners, ...partners].map((partner, index) => (
              <div className="sf-logo-card" key={index}>
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="sf-logo-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;