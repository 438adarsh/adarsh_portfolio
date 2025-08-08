import React from "react";
import './Achievements.css';
import { FaMedal, FaAward, FaCertificate, FaBolt, FaStar } from 'react-icons/fa';

const Achievements = () => {
  const items = [
    {
      icon: <FaMedal className="ach-icon" />,
      text: "Selected for the year-long Aspire Leaders Program, founded by Harvard Business School faculty, focused on global leadership and personal development."
    },
    {
      icon: <FaAward className="ach-icon" />,
      text: "Completed a 3-month Data Science with Python training program at Sipalaya Infotech Pvt. Ltd."
    },

      {
      icon: <FaAward className="ach-icon" />,
      text: "Completed a 3-month Full Stack Development training program using the MERN stack at Nohub Academy."
    },

    {
      icon: <FaStar className="ach-icon" />,
      text: "Solved over 100 problems on LeetCode and actively practiced on platforms like HackerRank and GeeksforGeeks."
    },
  ];

  return (
    <section className="achievements-outer">
      <div className="achievements-section" id="achievements">
        <h2 className="achievements-heading">Achievements</h2>
        <div className="achievements-card">
          <ul className="achievements-list">
            {items.map((item, index) => (
              <li key={index} className="achievement-item">
                {item.icon}
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
