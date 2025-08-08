import React from "react";
import './Projects.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Indian Currency Recognition for Visually Impaired Using Deep Learning Techniques',
      links: {
        github: 'https://github.com/438adarsh/Indian-Currency-Recognition-for-Visually-Impaired-Using-Deep-Learning-Technique',
      },
      responsibilities: [
        'Built UI with Flutter and deployed model using TensorFlow Lite for Android.',
        'Used VGG16 with transfer learning for high accuracy on Indian currency dataset.',
        'Integrated real-world image testing and audio output feature for visually impaired users.',
      ]
    },
    {
      title: 'Task Management web application using MERN stack',
      links: {
        github: 'https://github.com/1Manisha1/Text-Based-Emotion-Detection'
      },
      responsibilities: [
        'Built a full-stack task manager web app using MERN stack to perform CRUD operations on tasks.',
        'Integrated RESTful APIs with React frontend and MongoDB Atlas database.',
        'Deployed the app using [platform] and implemented responsive UI for task management',
      ]
    },
    {
      title: 'React-Based Resume Builder Web Application',
      links: {
        github: 'https://github.com/438adarsh/438adarsh-Resume-Builder-React'
      },
      responsibilities: [
        'Developed a single-page web application using React, React-Bootstrap, and Redux to allow users to dynamically build and preview resumes.',
        'Implemented modular components with React Hooks for real-time input handling and live resume rendering.', 
        'Integrated icon libraries and responsive styling to create a user-friendly and customizable resume-building experience.' ,
      ]
    }
  ];

  return (
    <section className="projects-outer">
  <div className="projects-section-wrapper" id="projects-section">
    <div className="projects-section">
      <h2 className="section-heading">Projects</h2>
      <div className="projects-card">
        <div className="timeline">
          {projects.map((proj, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  {proj.title}
                  {proj.links?.github && (
                    <a href={proj.links.github} target="_blank" rel="noopener noreferrer">
                      <FaGithub style={{ color: '#333' }} />
                    </a>
                  )}
                  {proj.links?.demo && (
                    <a href={proj.links.demo} target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt style={{ color: '#1a73e8' }} />
                    </a>
                  )}
                </h3>
                <ul>
                  {proj.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>
  );
};

export default Projects;
