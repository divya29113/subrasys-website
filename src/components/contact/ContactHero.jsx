import React from "react";
import "./contact.css";

function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-content">
        <div className="contact-badge">Get in Touch</div>

        <h1 className="contact-title">
          Let&apos;s Start Your <span>Success Story</span>
        </h1>

        <p className="contact-description">
          Have questions about our courses? Want to discuss your career goals?
          We&apos;re here to help you every step of the way.
        </p>
      </div>
    </section>
  );
}

export default ContactHero;