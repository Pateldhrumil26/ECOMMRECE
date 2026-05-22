import React from "react";
import "../css/about.css";

const About = () => {
  return (
    <div className="about-container">
      
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Dhrumil</h1>
        <p>Your trusted online shopping destination</p>
      </div>

      {/* About Content */}
      <div className="about-content">

        <div className="about-card">
          <h2>Who We Are</h2>
          <p>
            Dhrumil is an online platform built to deliver quality products at
            affordable prices. Our goal is to make online shopping simple,
            fast, and enjoyable for everyone.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            To provide stylish, reliable, and affordable products while offering
            excellent customer support and a smooth shopping experience.
          </p>
        </div>

        <div className="about-card">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>✔ Quality checked products</li>
            <li>✔ Affordable pricing</li>
            <li>✔ Fast & secure delivery</li>
            <li>✔ Friendly customer support</li>
          </ul>
        </div>

      </div>

      {/* Footer Text */}
      <p className="about-footer">
        Thank you for choosing <strong>Dhrumil</strong>. We grow because of you ❤️
      </p>

    </div>
  );
};

export default About;
