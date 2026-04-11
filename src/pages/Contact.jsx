import React from "react";
import ContactHero from "../components/contact/ContactHero";
import ContactInfoSection from "../components/contact/ContactInfoSection";
import ContactMessageSection from "../components/contact/ContactMessageSection";

function Contact() {
  return (
    <div>
      <ContactHero />
      <ContactInfoSection />
      <ContactMessageSection />
    </div>
  );
}

export default Contact;