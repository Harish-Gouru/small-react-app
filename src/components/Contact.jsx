import React from "react";
import "./../App.css";

const Contact = () => {
  return (
    <div className="page">
      <div className="card">
        <h1>Contact Me</h1>

        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Email Address" />

        <textarea rows="5" placeholder="Your Message"></textarea>

        <button className="btn">Send Message</button>
      </div>
    </div>
  );
};

export default Contact;