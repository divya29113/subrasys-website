import React from "react";
import "./contact.css";

function ContactMessageSection() {
  return (
    <section className="contact-message-section">
      <div className="contact-message-container">
        {/* Left Side - Form */}
        <div className="contact-form-card">
          <h2 className="contact-section-title">Send Us a Message</h2>
          <p className="contact-section-text">
            Fill out the form below and our team will get back to you within 24
            hours.
          </p>

          <form className="contact-form">
            <div className="contact-form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                placeholder="Enter your full name"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="text"
                id="phone"
                placeholder="+91 9003537984"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder="Tell us about your goals, questions, or how we can help you..."
              ></textarea>
            </div>

            <button type="submit" className="contact-send-btn">
              Send Message <i className="bi bi-send"></i>
            </button>
          </form>
        </div>

        {/* Right Side */}
        <div className="contact-side-column">
          <div className="contact-social-card">
            <h2 className="contact-section-title">Connect With Us</h2>
            <p className="contact-section-text">
              Follow us on social media for updates, tips, and success stories
              from our community.
            </p>

            <div className="contact-social-buttons">
              <a href="#" className="social-btn instagram-btn">
                <i className="bi bi-instagram"></i> Instagram
              </a>

              <a href="#" className="social-btn youtube-btn">
                <i className="bi bi-youtube"></i> YouTube
              </a>

              <a href="#" className="social-btn linkedin-btn">
                <i className="bi bi-linkedin"></i> LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-hours-card">
            <h2 className="contact-section-title">Office Hours</h2>
            <p className="contact-section-text">
              Our team is available to assist you during these hours.
            </p>

            <div className="office-hours-list">
              <div className="office-hours-row">
                <span>Monday - Friday</span>
                <span>9:00 AM - 7:00 PM</span>
              </div>

              <div className="office-hours-row">
                <span>Saturday</span>
                <span>10:00 AM - 5:00 PM</span>
              </div>

              <div className="office-hours-row no-border">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactMessageSection;