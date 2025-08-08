// Intro.js
import React from 'react';
import './Intro.css';
import { FaDownload } from 'react-icons/fa';
import profilePic from '../assets/Adarsh_Kumar_Dubey_Photo.jpg';

const Intro = () => {
  return (
    <section className="intro-section" id="intro-section">
      <div className="resume-download-topright">
        <a href="/Adarsh_Kumar_Dubey_Resume.pdf" download className="resume-btn">
          <FaDownload className="resume-icon" />
          Download Resume
        </a>
      </div>

      <h2 className="section-heading">About Me</h2>

      <div className="intro-content">
        <div className="profile-photo">
          <img src={profilePic} alt="Profile" />
        </div>
        <div className="intro-text">
          <p>Hello! I’m Adarsh Kumar Dubey — a Computer Science graduate passionate about solving real-world problems and building impactful solutions in the fields of data and web development.</p>
          <p>I’ve developed multiple full-stack projects, gained hands-on experience in data analytics and machine learning, and actively improve my problem-solving skills through platforms like LeetCode. With a strong foundation in both software development and data-driven technologies, I’m focused on creating scalable, meaningful tech solutions.

</p>
        </div>
      </div>

      <h3 className="section-heading">My Skills</h3>

      <div className="skill-cards-grid">
        {/* Languages */}
        <div className="skill-card">
          <h4>Languages</h4>
          <div className="skills-container">
            {['Python', 'SQL', 'HTML/CSS', 'JavaScript'].map((skill, idx) => (
              <div className="skill-tag" key={idx}>{skill}</div>
            ))}
          </div>
        </div>

        {/* Frameworks & Libraries */}
        <div className="skill-card">
          <h4>Frameworks & Libraries</h4>
          <div className="skills-container">
            {['ReactJS', 'NodeJS', 'ExpressJS', 'Django'].map((skill, idx) => (
              <div className="skill-tag" key={idx}>{skill}</div>
            ))}
          </div>
        </div>

        {/* Tools & Platforms */}
        <div className="skill-card">
          <h4>Tools & Platforms</h4>
          <div className="skills-container">
            {['MongoDB', 'Power BI', 'Firebase', 'Postman', 'Git', 'GitHub', 'VS Code'].map((skill, idx) => (
              <div className="skill-tag" key={idx}>{skill}</div>
            ))}
          </div>
        </div>

        {/* Concepts */}
        <div className="skill-card">
          <h4>Concepts</h4>
          <div className="skills-container">
            {['Data Structures', 'Algorithms', 'Problem Solving'].map((skill, idx) => (
              <div className="skill-tag" key={idx}>{skill}</div>
            ))}
          </div>
        </div>

        {/* Extras */}
        <div className="skill-card">
          <h4>Extras</h4>
          <div className="skills-container">
            {['Canva', 'ChatGPT', 'GitHub Copilot', 'Microsoft PowerPoint'].map((skill, idx) => (
              <div className="skill-tag" key={idx}>{skill}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
