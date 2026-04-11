import React from "react";
import "./contact.css";

function ContactInfoSection() {
  return (
    <section className="contact-info-section">
      <div className="contact-info-container">
        <div className="contact-info-card">
          <div className="contact-info-icon">
            <i className="bi bi-envelope"></i>
          </div>
          <h3>Email</h3>
          <p>subrasysinfo@gmail.com</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">
            <i className="bi bi-telephone"></i>
          </div>
          <h3>Phone</h3>
          <p>+91 9003537984</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">
            <i className="bi bi-geo-alt"></i>
          </div>
          <h3>Location</h3>
          <p>21A, South Street, Sitra, Coimbatore</p>
        </div>
      </div>
    </section>
  );
}

export default ContactInfoSection;