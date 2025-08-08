import React from 'react';
import './Contact.css';
import { FaGithub, FaLinkedin,FaEnvelope, FaCode } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-outer-card">
        <div className="contact-card-wrapper">
          <h2 className="contact-title">Let's Connect!</h2>
          <p className="contact-subtext">
            I love meeting new people, collaborating on ideas, and sharing knowledge. Whether it’s a tech discussion, a creative project, or just a virtual coffee—reach out!
          </p>
          <div className="contact-cards">
            <a href="https://github.com/438adarsh" target="_blank" rel="noopener noreferrer" className="contact-card">
              <FaGithub className="contact-icon" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/adarsh-kumar-dubey-a667591a7/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <FaLinkedin className="contact-icon" />
              LinkedIn
            </a>
            <a href="mailto:adarshdubey1199@gmail.com" className="contact-card">
              <FaEnvelope className="contact-icon" />
              Email
            </a>
            <a href="https://leetcode.com/u/438adarshh/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <FaCode className="contact-icon" />
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
