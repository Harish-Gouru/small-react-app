import React from "react";
import "./../App.css";

const About = () => {
  return (
    <div className="page">
      <div className="card">
        <h1>About Me</h1>

        <p>
          I'm a passionate React Developer who enjoys creating beautiful,
          responsive, and user-friendly web applications.
        </p>

        <div className="skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Python</span>
        </div>
      </div>
    </div>
  );
};

export default About;