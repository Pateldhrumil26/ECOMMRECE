import React from "react";
import "../css/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="subscribe">
        <h2>Subscribe to Get <br />Special Price</h2>
        <div className="subscribe-box">
          <input type="email" placeholder="Email address" />
          <button>SUBSCRIBE</button>
        </div>
      </div>

      <div className="footer-sections">
        <div className="footer-column brand">
          <h3>Dhrumil patel</h3>
          <p>
            Welcome to e commerce, your one-stop shop for high-quality products at unbeatable prices. Discover a wide range of fashion products. Fast delivery and customer satisfaction guaranteed.
          </p>
          <div className="social-icons">
            <i className="fab fa-instagram"></i>
            <i className="fab fa-facebook"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-youtube"></i>
          </div>
        </div>

        <div className="footer-column">
          <h4>ON OUR SITE</h4>
          <ul>
            <li>About</li>
            <li>Features</li>
            <li>Support</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>RESOURCES</h4>
          <ul>
            <li>Career</li>
            <li>Blog</li>
            <li>Legal</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>CONTACT</h4>
          <ul>
            <li>dhrumil@gmail.com</li>
            <li>9726152534</li>
            <li>gadhinagar</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 dhrumil. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
