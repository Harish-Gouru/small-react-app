import React from "react";
import "./../App.css";

const Home = () => {
  return (
    <div className="page">
      <div className="card">
        <h1>Welcome to My React Website 👋</h1>

        <p>
          Learn React, build modern applications, and become a professional
          Frontend Developer.
        </p>

        <button className="btn">Get Started</button>
      </div>
    </div>
  );
};

export default Home;